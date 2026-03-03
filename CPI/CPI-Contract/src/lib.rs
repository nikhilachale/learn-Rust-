use solana_program::{
    account_info::{next_account_info, AccountInfo},
    entrypoint,
    entrypoint::ProgramResult,
    instruction::{AccountMeta, Instruction},
    program::invoke,
    pubkey::Pubkey,
};

entrypoint!(process_instruction);

pub fn process_instruction(
    _program_id: &Pubkey,
    accounts: &[AccountInfo],
    _instruction_data: &[u8],
) -> ProgramResult {
    let mut iter = accounts.iter();

    let data_account = next_account_info(&mut iter)?;
    let double_program = next_account_info(&mut iter)?;

    let ix = Instruction {
        program_id: *double_program.key,
        accounts: vec![
            AccountMeta {
                pubkey: *data_account.key,
                is_signer: false,
                is_writable: true,
            }
        ],
        data: vec![], // pass instruction data if required
    };

    invoke(
        &ix,
        &[
            data_account.clone(),
            double_program.clone(),
        ],
    )?;

    Ok(())
}