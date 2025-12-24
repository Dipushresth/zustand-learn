import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import { users } from "@/data/user";

// async function getData(): Promise<Payment[]> {
//   // Fetch data from your API here.
//   return [
//     {
//       id: "a1f3e9d2",
//       amount: 150,
//       status: "pending",
//       email: "alex@example.com",
//     },
//     {
//       id: "b7c2a8f1",
//       amount: 320,
//       status: "processing",
//       email: "sara@example.com",
//     },
//     {
//       id: "c9d1e4a6",
//       amount: 980,
//       status: "failed",
//       email: "mike@example.com",
//     },
//     {
//       id: "d4e8a2c7",
//       amount: 450,
//       status: "success",
//       email: "linda@example.com",
//     },
//     {
//       id: "e6a3b9d1",
//       amount: 120,
//       status: "pending",
//       email: "robert@example.com",
//     },

//     {
//       id: "f2c8d7a4",
//       amount: 760,
//       status: "processing",
//       email: "emily@example.com",
//     },
//     {
//       id: "g1d9e4b6",
//       amount: 220,
//       status: "success",
//       email: "daniel@example.com",
//     },
//     {
//       id: "h8a7c3e2",
//       amount: 540,
//       status: "failed",
//       email: "nina@example.com",
//     },
//     {
//       id: "i5e4d9a1",
//       amount: 300,
//       status: "pending",
//       email: "kevin@example.com",
//     },
//     {
//       id: "j6c2b8d4",
//       amount: 890,
//       status: "processing",
//       email: "amy@example.com",
//     },

//     {
//       id: "k9a3e1d7",
//       amount: 110,
//       status: "success",
//       email: "chris@example.com",
//     },
//     {
//       id: "l4d8c6a2",
//       amount: 670,
//       status: "failed",
//       email: "laura@example.com",
//     },
//     {
//       id: "m2e9a7d5",
//       amount: 240,
//       status: "pending",
//       email: "steve@example.com",
//     },
//     {
//       id: "n7c1b6e9",
//       amount: 999,
//       status: "processing",
//       email: "rachel@example.com",
//     },
//     {
//       id: "o3a5d8e2",
//       amount: 180,
//       status: "success",
//       email: "tom@example.com",
//     },

//     {
//       id: "p8e4a2c9",
//       amount: 430,
//       status: "failed",
//       email: "jessica@example.com",
//     },
//     {
//       id: "q6b7d1a4",
//       amount: 520,
//       status: "pending",
//       email: "mark@example.com",
//     },
//     {
//       id: "r1d9c8e6",
//       amount: 275,
//       status: "processing",
//       email: "anna@example.com",
//     },
//     {
//       id: "s4a2e7d8",
//       amount: 840,
//       status: "success",
//       email: "paul@example.com",
//     },
//     {
//       id: "t9c5b6a1",
//       amount: 360,
//       status: "failed",
//       email: "karen@example.com",
//     },

//     {
//       id: "u2e8d4a9",
//       amount: 190,
//       status: "pending",
//       email: "victor@example.com",
//     },
//     {
//       id: "v7a1c6d5",
//       amount: 610,
//       status: "processing",
//       email: "oliver@example.com",
//     },
//     {
//       id: "w3d9e2a8",
//       amount: 720,
//       status: "success",
//       email: "sophia@example.com",
//     },
//     {
//       id: "x5c4a7e1",
//       amount: 260,
//       status: "failed",
//       email: "harry@example.com",
//     },
//     {
//       id: "y8d2b9a6",
//       amount: 480,
//       status: "pending",
//       email: "isabella@example.com",
//     },

//     {
//       id: "z1a6e5d9",
//       amount: 930,
//       status: "processing",
//       email: "ethan@example.com",
//     },
//     {
//       id: "aa7d4c2e",
//       amount: 140,
//       status: "success",
//       email: "mia@example.com",
//     },
//     {
//       id: "bb3e9a8d",
//       amount: 560,
//       status: "failed",
//       email: "noah@example.com",
//     },
//     {
//       id: "cc8a1d7e",
//       amount: 310,
//       status: "pending",
//       email: "ava@example.com",
//     },
//     // ...
//   ];
// }

export default async function Page() {
  // const data = await getData();

  return (
    <section className="p-24">
      <div className="container">
        <h1 className="text-3xl font-bold">All Users</h1>
        <DataTable columns={columns} data={users} />
      </div>
    </section>
  );
}
