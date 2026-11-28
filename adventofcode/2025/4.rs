// rustc ./4.rs -o ./4.exe && cat ./4input.txt | ./4.exe
use std::io::{self, Read};

// The forklifts can only access a roll of paper if there are fewer than four rolls of paper in the eight adjacent positions
// const EX_B : u8 = 12;
fn main () {
    let mut input = String::new();
    io::stdin()
        .read_to_string(&mut input)
        .expect("Failed to read line");

    let vec = input.lines()
        .filter(|s| !s.is_empty())
        .collect::<Vec<_>>();

    let mut total : u32 = 0;
    for line in vec {
        // println!("{}", line);
        if line.len() <= 0 {
            break;
        }
        

    }

    println!("result a: {}", total);
    // println!("result b: {}", totalb);
}
