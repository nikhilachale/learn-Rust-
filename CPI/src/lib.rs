use borsh::{BorshDeserialize, BorshSerialize};
use solana_program::{
    account_info::{next_account_info, AccountInfo},
    entrypoint,
    entrypoint::ProgramResult,
    msg,
    program_error::ProgramError,
    pubkey::Pubkey,
};

entrypoint!(process_instruction);

#[derive(BorshSerialize, BorshDeserialize, Debug)]
pub struct OnChainData {
    pub count: u32,
}

pub fn process_instruction(
    program_id: &Pubkey,
    accounts: &[AccountInfo],
    _instruction_data: &[u8],
) -> ProgramResult {
    let accounts_iter = &mut accounts.iter();

    let data_account = next_account_info(accounts_iter)?;
    let user_acc = next_account_info(accounts_iter)?;

    // Ensure signer
    if !user_acc.is_signer {
        return Err(ProgramError::MissingRequiredSignature);
    }

    // Ensure account owned by program
    if data_account.owner != program_id {
        return Err(ProgramError::IncorrectProgramId);
    }

    if !data_account.is_writable {
        return Err(ProgramError::InvalidAccountData);
    }

    let mut counter =
        OnChainData::try_from_slice(&data_account.data.borrow())
            .unwrap_or(OnChainData { count: 0 });

    if counter.count == 0 {
        counter.count = 1;
    } else {
        counter.count = counter
            .count
            .checked_mul(2)
            .ok_or(ProgramError::InvalidInstructionData)?;
    }

    counter.serialize(&mut &mut data_account.data.borrow_mut()[..])?;

    msg!("Counter value: {}", counter.count);

    Ok(())
}