
pub fn writeToFile(contents: String, destination: String) -> std::io::Result<()> {
    fs::write(destination, contents)?;
    Ok(())
}