// use std::io;
use std::fs;

pub fn write_to_file(contents: String, destination: String) -> std::io::Result<()> {
    fs::write(destination, contents)?;
    Ok(())
}