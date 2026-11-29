// rustc ./4.rs -o ./4.exe && cat ./4input.txt | ./4.exe
use std::io::{self, Read};

// The forklifts can only access a roll of paper if there are fewer than four rolls of paper in the eight adjacent positions

// Once a roll of paper can be accessed by a forklift, it can be removed. Once a roll of paper is removed, the forklifts might be able to access more rolls of paper, which they might also be able to remove. How many total rolls of paper could the Elves remove if they keep repeating this process?

const ROLL : char = '@';
fn main () {
    let mut input = String::new();
    io::stdin()
        .read_to_string(&mut input)
        .expect("Failed to read line");

    let mut vec = input.lines()
        .filter(|s| !s.is_empty())
        .collect::<Vec<_>>();

    let mut total : u32 = 0;
    let mut changes_happening = true;
    while changes_happening {
        changes_happening = false;
        for (lineNumber, line) in vec.clone().into_iter().enumerate() {
            if line.len() <= 0 {
                continue;
            }
            for (columnNumber, character) in line.chars().enumerate() {
                if character != ROLL {
                    continue;
                }
                let mut adjacent_x_offset = -1;
                let mut adjacentRolls = 0; // count itself
                // double while loop to go over each adjacent character in this 2D
                // Vec
                while adjacent_x_offset <= 1 {
                    let mut adjacent_y_offset = -1;
                    while adjacent_y_offset <= 1 {
                        let adjacent_y = columnNumber as isize+adjacent_y_offset;
                        let mut skip = false;
                        if adjacent_y >= line.len() as isize {
                            skip = true;
                        }
                        if adjacent_y < 0 {
                            skip = true;
                        }
                        let adjacent_x = lineNumber as isize+adjacent_x_offset;
                        if adjacent_x >= (line.chars()).count() as isize {
                            skip = true;
                        }
                        if adjacent_x < 0 {
                            skip = true;
                        }
                        if !skip && vec[adjacent_x as usize].chars().nth(adjacent_y as usize).expect("Invalid column") == ROLL {
                            adjacentRolls += 1
                        }
                        adjacent_y_offset += 1;
                    }
                    adjacent_x_offset += 1;
                }
                let minimum_adjacent_rolls = 5;
                if adjacentRolls < minimum_adjacent_rolls {
                    // println!("{}", character);
                    total += 1;
                    changes_happening = true;
                }
            }
        }
    }

        

    println!("result a: {}", total);
    // println!("result b: {}", totalb);
}
