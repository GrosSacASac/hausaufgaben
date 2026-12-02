use std::io;
// use std::fs;
// use std::cmp::Ordering;
// use rand::prelude::*;
use super::cli_sub::*;
use super::write;



fn store_verbs () -> () {
    let j = 0;

    let mut verbs_to_store = "".to_string();
    let pronouns = [
        "je/j'",
        "tu",
        "il/elle/on",
        "nous",
        "vous",
        "ils/elles"
    ];
    println!("Verbe à l'infinitif:");
    let mut infinitif = String::new();
    io::stdin()
        .read_line(&mut infinitif) 
        .expect("Error reading input");
    
    verbs_to_store.push_str(&infinitif);

    for i in 0..pronouns.len() {
        // verbs_to_store.push_str("\n");
        println!("{}", pronouns[i]);
        
        let mut input = String::new();
        io::stdin()
            .read_line(&mut input) 
            .expect("Error reading input");
        verbs_to_store.push_str(&input);
        
    }
    write::write_to_file(verbs_to_store, format!("./verbs{}.txt", j));
    return;
}

pub const D: &str = "store verbs";
// impl fmt::Display for store_verbs {
    //     fn fmt (self) -> fmt::Result {
        //         return "store verbs";
        //     }
        // }
pub const STORE_VERBS: cli_sub = cli_sub{
    p: store_verbs,
    name: "enregister des verbes"
};

