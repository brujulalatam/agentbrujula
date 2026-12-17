#![no_std]

//! La Bóveda: holds 5555 XLM and hands them, once, to whoever presents the
//! code. Only the SHA-256 of the code is stored, never the code itself.

use soroban_sdk::{
    contract, contracterror, contractimpl, contracttype, panic_with_error, token, Address, Bytes,
    BytesN, Env, String,
};

/// 5555 XLM in stroops.
pub const AMOUNT: i128 = 5555_0000000;
const MAX_CODE_LEN: usize = 64;

#[contracttype]
enum Key {
    Token,
    Hash,
    Claimed,
}

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq)]
#[repr(u32)]
pub enum Error {
    AlreadyClaimed = 1,
    WrongCode = 2,
    InvalidCode = 3,
}

#[contract]
pub struct Boveda;

#[contractimpl]
impl Boveda {
    pub fn __constructor(env: Env, token: Address, code_hash: BytesN<32>) {
        env.storage().instance().set(&Key::Token, &token);
        env.storage().instance().set(&Key::Hash, &code_hash);
        env.storage().instance().set(&Key::Claimed, &false);
    }

    /// Moves 5555 XLM from `from` into the vault.
    pub fn deposit(env: Env, from: Address) {
        from.require_auth();
        token_client(&env).transfer(&from, &env.current_contract_address(), &AMOUNT);
    }

    /// Sends the 5555 XLM to `to` if `code` hashes to the stored hash. Once.
    pub fn claim(env: Env, to: Address, code: String) {
        to.require_auth();
        if Self::claimed(env.clone()) {
            panic_with_error!(&env, Error::AlreadyClaimed);
        }
        let len = code.len() as usize;
        if len == 0 || len > MAX_CODE_LEN {
            panic_with_error!(&env, Error::InvalidCode);
        }
        let mut buf = [0u8; MAX_CODE_LEN];
        code.copy_into_slice(&mut buf[..len]);
        let hash: BytesN<32> = env.crypto().sha256(&Bytes::from_slice(&env, &buf[..len])).into();
        let expected: BytesN<32> = env.storage().instance().get(&Key::Hash).unwrap();
        if hash != expected {
            panic_with_error!(&env, Error::WrongCode);
        }
        env.storage().instance().set(&Key::Claimed, &true);
        token_client(&env).transfer(&env.current_contract_address(), &to, &AMOUNT);
    }

    /// What the vault holds, in stroops.
    pub fn balance(env: Env) -> i128 {
        token_client(&env).balance(&env.current_contract_address())
    }

    pub fn claimed(env: Env) -> bool {
        env.storage().instance().get(&Key::Claimed).unwrap_or(false)
    }
}

fn token_client(env: &Env) -> token::Client<'_> {
    let address: Address = env.storage().instance().get(&Key::Token).unwrap();
    token::Client::new(env, &address)
}

#[cfg(test)]
mod test;
