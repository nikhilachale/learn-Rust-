// fn main() {
//     // println!("Hello, world!");
//     // println!("Sum: {}", sum(5, 10));
//     // if sum(5, 10) > 10 {
//     //     println!("The sum is greater than 10");
//     // } else {
//     //     println!("The sum is not greater than 10");
//     // }

//     //  let greeting = String::from("hello world");
//     // println!("{}", greeting);


//     let mut s1 = String::from("hello");
//     let s2 = & s1; 
    
// }

// fn sum(a: i32, b: i32) -> i32 {
//    return  a + b
// }


// fn find_first_a(s: String) -> Option<i32> {
//     for (index, character) in s.chars().enumerate() {
//         if character == 'a' {
//             return Some(index as i32);
//         }
//     }
//     return None;
// }

// struct User {
//     id: u32,
//     name: String,

// }


// #[allow(dead_code)]
// enum PaymentStatus {
//     Pending,
//     Completed,
//     Failed(String), // optional datas
// }

// fn divide(a: i32, b: i32) -> Result<i32, String> {
//     if b == 0 {
//         return Err("Division by zero".to_string());
//     }
//     Ok(a / b)
// }


   


// fn check(status: PaymentStatus) {
//     match status {
//         PaymentStatus::Pending => println!("Processing..."),
//         PaymentStatus::Completed => println!("Success"),
//         PaymentStatus::Failed(reason) => println!("Failed: {}", reason),
      
//     }
// }



use std::fmt;
#[derive(Debug)]

struct Rect {
    width: u32,
    height: u32,
}

impl fmt::Display for Rect {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "({}, {})", self.width, self.height)
    }
}
fn main() {
//     use uuid::Uuid;
//   use dotenv::dotenv;
// use std::env;
//     use chrono::prelude::*;

// let utc: DateTime<Utc> = Utc::now(); // e.g. `2014-11-28T12:45:59.324310806Z`
//     println!("Current UTC time: {}", utc);
// dotenv().ok();
//   let var = env::var("REDIS_ADDRESS").unwrap();
//   println!("{}", var);

// let local: DateTime<Local> = Local::now(); // e.g. `2014-11-28T21:45:59.324310806+09:00`
//     println!("Current Local time: {}", local);
//     let random_uuid = Uuid::new_v4();
//   println!("{}", random_uuid);

// let u = User {
//         id: 1,
//         name: String::from("Nikhil"),
    
//     };

//     println!("{} - {}", u.id, u.name);
// check(PaymentStatus::Failed(String::from("Network error")));

//  match divide(10, 0) {
//         Ok(v) => println!("Value: {}", v),
//         Err(e) => println!("Error: {}", e),
//     }

let x = -5; 
// assert!(x>0,"x must be greater than 0"); // This will check if x is greater than 0, and if not, it will panic with the message "x must be greater than 0"

// panic!("This is a panic!"); // This will cause the program to crash with a message

println!("{:?}", x);
println!("{:#?}", x); // pretty-print

let v = vec![1, 2, 3];
println!("{:?}", v);

let s = Rect { width: 100, height: 100 };
    println!("{:#?}", s);

}


