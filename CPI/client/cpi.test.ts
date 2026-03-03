import { Keypair, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction, TransactionInstruction } from "@solana/web3.js";
import { expect, test } from "bun:test";
import { LiteSVM } from "litesvm";
test("cpi transfer", () => {

    let svm = new LiteSVM();
    const cpiContract = PublicKey.unique();
    const doubleContract = PublicKey.unique();
    svm.addProgramFromFile(cpiContract, "./cpi.so");
    svm.addProgramFromFile(doubleContract, "./double.so");
    const dataAccount = new Keypair();
    const payer = new Keypair();
    svm.airdrop(payer.publicKey, BigInt(LAMPORTS_PER_SOL));

    createDataAccount(svm, dataAccount, payer, doubleContract);

    let ins = new TransactionInstruction({
        keys: [{
            pubkey: dataAccount.publicKey,
            isSigner: true,
            isWritable: true
        },
        {
            pubkey: doubleContract,
            isSigner: false,
            isWritable: false
        }
        ],
        programId: cpiContract,
        data: Buffer.from(""), // Initialize with 0
    });

    const blockhash = svm.latestBlockhash();
    const tx2 = new Transaction();
    tx2.recentBlockhash = blockhash;
    tx2.add(ins);
    tx2.sign(payer,dataAccount);
    const res = svm.sendTransaction(tx2);
    console.log(res.toString());
    const dataAccountData= svm.getAccount(dataAccount.publicKey)?.data;
    if (!dataAccountData) {
        throw new Error("Data account not found");
    }
   
  const raw = Array.from(dataAccountData);
  expect(raw).toEqual([1, 0, 0, 0]);
    svm.expireBlockhash()


});

function createDataAccount(svm: LiteSVM, dataAccount: Keypair, payer: Keypair, contractPubKey: PublicKey) {
    const ixs = [
        SystemProgram.createAccount({
            fromPubkey: payer.publicKey,
            newAccountPubkey: dataAccount.publicKey,
            lamports: Number(svm.minimumBalanceForRentExemption(BigInt(4))),
            space: 4,
            programId: contractPubKey,
        }),
    ];
    const tx = new Transaction();
    const blockhash = svm.latestBlockhash();
    tx.recentBlockhash = blockhash;
    tx.add(...ixs);
    tx.sign(payer, dataAccount);

    svm.sendTransaction(tx);
}