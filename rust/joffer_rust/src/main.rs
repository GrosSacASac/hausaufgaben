use std::io;
// use std::fs;
// use std::cmp::Ordering;
// use rand::prelude::*;
mod store_verbs;
use store_verbs::*;
mod cli_sub;
mod write;

fn main() {
    // let target = rand::rng().random_range(0..=8);;
    let programs = [STORE_VERBS];
    // (STORE_VERBS.p)();
    loop {
        
        println!("Choose a program (0 to {})", programs.len() -1);
        for i in 0..programs.len() {
            println!("[{}] {}", i, &programs[i].name);
            
        }

        let mut input = String::new();
        io::stdin()
            .read_line(&mut input) 
            .expect("Error reading input");
        
        let inputNumber: usize = match input.trim().parse() {
            Err(_) => {
                println!("Error reading a number");
                continue;
            },
            Ok(the_number) => {
                the_number
            }
        };
        if inputNumber >= programs.len() {
            continue;
        }
        (programs[inputNumber].p)();



        // println!("input = {inputNumber}");
        // if inputNumber == 0 {
        //     store_verbs::store_verbs();
        // }
        
        // match inputNumber.cmp(&target) {
        //     Ordering::Less => {println!("Too small! \n")}
        //     Ordering::Equal => {
        //         println!("Exactly! Well done! \n\n");
        //         break;
        //     }
        //     Ordering::Greater => {println!("Too big! \n")}
        // }
    }

}
// use std::io::prelude::*;

// The forklifts can only access a roll of paper if there are fewer than four rolls of paper in the eight adjacent positions

// Once a roll of paper can be accessed by a forklift, it can be removed. Once a roll of paper is removed, the forklifts might be able to access more rolls of paper, which they might also be able to remove. How many total rolls of paper could the Elves remove if they keep repeating this process?
// fn main () {
//     let mut input = String::new();
//     io::stdin()
//         .read_to_string(&mut input)
//         .expect("Failed to read line");
        
//     let mut vec = input.lines()
//         .filter(|s| !s.is_empty())
//         .map(|s| s.to_string())
//         .collect::<Vec<_>>();

//     let mut total : u32 = 0;
//     let mut changes_happening = true;
//     let mut step = 0;
//     let mut strRepresentation = "".to_string();
//     let mut nextLine;
//     while changes_happening {
//         changes_happening = false;
//         let mut nextVec = Vec::new();
//         for (lineNumber, line) in vec.clone().into_iter().enumerate() {
//             if line.len() <= 0 {
//                 continue;
//             }
//             nextLine = "".to_string();
//             for (columnNumber, character) in line.chars().enumerate() {
//                 if character != ROLL {
//                     nextLine.push_str(&EMPTY.to_string());
//                     strRepresentation.push_str(&EMPTY.to_string());
//                     continue;
//                 }
//                 let mut adjacent_x_offset = -1;
//                 let mut adjacentRolls = 0; // count itself
//                 // double while loop to go over each adjacent character in this 2D
//                 // Vec
//                 while adjacent_x_offset <= 1 {
//                     let mut adjacent_y_offset = -1;
//                     while adjacent_y_offset <= 1 {
//                         let adjacent_y = columnNumber as isize+adjacent_y_offset;
//                         let mut skip = false;
//                         if adjacent_y >= line.len() as isize {
//                             skip = true;
//                         }
//                         if adjacent_y < 0 {
//                             skip = true;
//                         }
//                         let adjacent_x = lineNumber as isize+adjacent_x_offset;
//                         if adjacent_x >= (line.chars()).count() as isize {
//                             skip = true;
//                         }
//                         if adjacent_x < 0 {
//                             skip = true;
//                         }
//                         if !skip && vec[adjacent_x as usize].chars().nth(adjacent_y as usize).expect("Invalid column") == ROLL {
//                             adjacentRolls += 1
//                         }
//                         adjacent_y_offset += 1;
//                     }
//                     adjacent_x_offset += 1;
//                 }
//                 let minimum_adjacent_rolls = 5;
//                 if adjacentRolls < minimum_adjacent_rolls {
//                     // println!("{}", character);
//                     total += 1;
//                     changes_happening = true;
//                     nextLine.push_str(&EMPTY.to_string());
//                     strRepresentation.push_str(&EMPTY.to_string());
//                 } else {
//                     nextLine.push_str(&ROLL.to_string());
//                     strRepresentation.push_str(&ROLL.to_string());
//                 }
//             }
//             strRepresentation.push_str("\n");
//             nextVec.push(nextLine);
//         }
//         vec = nextVec;
//         step += 1;
//         write_to_file(strRepresentation, format!("./4step{}.txt", step));
//         strRepresentation = "".to_string();
//     }

        

//     println!("result a: {}", total);
// }
