import { expect, test } from "bun:test";
import { LiteSVM } from "litesvm";
import {
    PublicKey,
    Transaction,
    SystemProgram,
    Keypair,
    LAMPORTS_PER_SOL,
    TransactionInstruction,
} from "@solana/web3.js";

test("one transfer", () => {
    console.log("Starting transfer test...");
    const svm = new LiteSVM();
    const contractPubKey = PublicKey.unique();
    svm.addProgramFromFile(contractPubKey, "./new.so");
    const payer = new Keypair();
    svm.airdrop(payer.publicKey, BigInt(LAMPORTS_PER_SOL));

    const dataAccount = new Keypair();
    const blockhash = svm.latestBlockhash();
    const rentLamports = svm.minimumBalanceForRentExemption(BigInt(4));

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
    tx.recentBlockhash = blockhash;
    tx.add(...ixs);
    tx.sign(payer, dataAccount);

    svm.sendTransaction(tx);

    const balanceAfter = svm.getBalance(dataAccount.publicKey);
    if (balanceAfter === null) {
        throw new Error("Balance is null");
    }

    expect(balanceAfter).toBe(svm.minimumBalanceForRentExemption(BigInt(4)));


    //


    function doubleit() {
        const ix2 = new TransactionInstruction({
            keys: [{
                pubkey: dataAccount.publicKey,
                isSigner: false,
                isWritable: true
            },
            {
                pubkey: payer.publicKey,
                isSigner: true,
                isWritable: true
            }
        ],
            programId: contractPubKey,
            data: Buffer.from(""), // Initialize with 0

        })
        const blockhash = svm.latestBlockhash();
        const tx2 = new Transaction();
        tx2.recentBlockhash = blockhash;
        tx2.add(ix2);
        tx2.sign(payer);

       const res= svm.sendTransaction(tx2);
        console.log (res.toString());
        svm.expireBlockhash()
    }

    doubleit();
    

    const newDataAcc = svm.getAccount(dataAccount.publicKey);
    console.log("Data account info:", newDataAcc);
    const raw = Array.from(newDataAcc?.data ?? []);
    expect(raw).toEqual([1, 0, 0, 0]);



});
