use std::io;
// use std::fs;
use std::fmt;
// use std::cmp::Ordering;
// use rand::prelude::*;
use super::cli_sub::*;



fn store_verbs () -> () {
    loop {
        
        println!("input verbs");
        for i in 0..6 {
            println!("input verb for x");
            
            let mut input = String::new();
            io::stdin()
            .read_line(&mut input) 
            .expect("Error reading input");
            
        }
        return;
    }
}

pub const d: &str = "store verbs";
// impl fmt::Display for store_verbs {
    //     fn fmt (self) -> fmt::Result {
        //         return "store verbs";
        //     }
        // }
pub static store_verbss: cli_sub = cli_sub{p: store_verbs, name: "my name"};

