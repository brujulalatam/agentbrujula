extern crate std;

use super::*;
use soroban_sdk::{testutils::Address as _, token::StellarAssetClient, Address, BytesN, Env, String};

// sha256("Ship It")
const HASH: [u8; 32] = [
    0x71, 0x21, 0xf6, 0xba, 0x95, 0x48, 0xcb, 0x8c, 0xf2, 0x9a, 0x1d, 0x8d, 0xaf, 0xca, 0xe8, 0xce,
    0xfd, 0x0f, 0x5b, 0x97, 0xdb, 0xb5, 0xaf, 0x25, 0x32, 0xeb, 0x6f, 0xfc, 0xb7, 0x99, 0xe6, 0x6e,
];

/// The contract error code a failed call came back with.
fn contract_error<T: core::fmt::Debug, I: core::fmt::Debug>(r: Result<T, Result<soroban_sdk::Error, I>>) -> u32 {
    let e = r.expect_err("the claim should fail").expect("a contract error");
    assert!(e.is_type(soroban_sdk::xdr::ScErrorType::Contract), "{e:?}");
    e.get_code()
}

fn setup() -> (Env, BovedaClient<'static>, token::Client<'static>, Address) {
    let env = Env::default();
    env.mock_all_auths();
    let issuer = Address::generate(&env);
    let sac = env.register_stellar_asset_contract_v2(issuer);
    let admin = Address::generate(&env);
    StellarAssetClient::new(&env, &sac.address()).mint(&admin, &(AMOUNT * 2));
    let id = env.register(Boveda, (sac.address(), BytesN::from_array(&env, &HASH)));
    let vault = BovedaClient::new(&env, &id);
    vault.deposit(&admin);
    let tok = token::Client::new(&env, &sac.address());
    (env, vault, tok, admin)
}

#[test]
fn deposit_fills_the_vault() {
    let (_env, vault, _tok, _admin) = setup();
    assert_eq!(vault.balance(), AMOUNT);
    assert!(!vault.claimed());
}

#[test]
fn right_code_pays_once() {
    let (env, vault, tok, _admin) = setup();
    let to = Address::generate(&env);
    vault.claim(&to, &String::from_str(&env, "Ship It"));
    assert_eq!(tok.balance(&to), AMOUNT);
    assert_eq!(vault.balance(), 0);
    assert!(vault.claimed());

    let other = Address::generate(&env);
    let again = vault.try_claim(&other, &String::from_str(&env, "Ship It"));
    assert_eq!(contract_error(again), Error::AlreadyClaimed as u32);
    assert_eq!(tok.balance(&other), 0);
}

#[test]
fn wrong_code_is_refused() {
    let (env, vault, tok, _admin) = setup();
    let to = Address::generate(&env);
    for code in ["ship it", "Ship It ", "nope"] {
        let r = vault.try_claim(&to, &String::from_str(&env, code));
        assert_eq!(contract_error(r), Error::WrongCode as u32);
    }
    let empty = vault.try_claim(&to, &String::from_str(&env, ""));
    assert_eq!(contract_error(empty), Error::InvalidCode as u32);
    assert_eq!(tok.balance(&to), 0);
    assert_eq!(vault.balance(), AMOUNT);
}
