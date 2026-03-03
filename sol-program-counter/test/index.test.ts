import { expect, test } from "bun:test";
import { Counter_Size, CounterAccount, schema } from "./Types";
import { Connection, Keypair, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import * as borsh from "borsh";

let adminAccount = Keypair.generate();
let dataAccount = Keypair.generate();
const PROGRAM_ID = new PublicKey("4Ag4DNRppDk7VHUWoz7is8Zx22mSSMvSM4Y6BQvTp5aX");


test("Account is initiated", async() => {
 
  const connection = new Connection("http://127.0.1:8899", "confirmed");
  const txn =await connection.requestAirdrop(adminAccount.publicKey,1e9);
  await connection.confirmTransaction(txn);
  const data = await connection.getAccountInfo(adminAccount.publicKey);
  console.log("Data:", data);

  const lamports =await connection.getMinimumBalanceForRentExemption(Counter_Size);
  console.log("Lamports:", lamports);

  const ix= SystemProgram.createAccount(    
    {
      fromPubkey:adminAccount.publicKey,
      lamports,
      space:Counter_Size,
      newAccountPubkey:dataAccount.publicKey,
      programId:PROGRAM_ID

    }
  )

  const createAccountTxn= new Transaction().add(ix) ; 

  const Signature = await connection.sendTransaction(createAccountTxn,[adminAccount,dataAccount]);

  await connection.confirmTransaction(Signature);
  console.log("Signature:", Signature);
  console.log("Data Account:", dataAccount.publicKey.toBase58());

  const dataAccountInfo = await connection.getAccountInfo(dataAccount.publicKey);
  if (!dataAccountInfo?.data) {
    throw new Error("Data account info is missing");
  }

  const counter = borsh.deserialize(
    schema as any,
    dataAccountInfo.data
  ) as CounterAccount;
  console.log("Counter:", counter.count);

  expect(counter.count).toBe(0);

  

});