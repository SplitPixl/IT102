function onSubmitStudentData() {
    // if i were cooler i'd do document.querySelectorAll("#student input").forEach(...) but that's out of scope so whatever

    // get data from the form
    let firstName = document.getElementById("student.first-name").value
    let lastName = document.getElementById("student.last-name").value
    let favLang = document.getElementById("student.fav-lang").value

    // put data in the document
    document.getElementById("output.first-name").textContent = firstName
    document.getElementById("output.last-name").textContent = lastName
    document.getElementById("output.fav-lang").textContent = favLang

    // hey, we actually gotta show our output right?
    document.getElementById("output").classList.remove("hidden")
}

// make that button actually work
document.getElementById("student.update").addEventListener('click', e => {
    // we don't have a server to actually process that data so we should...
    e.preventDefault()
    // ...first
    // then we can actually run our page specific logic
    onSubmitStudentData()
})
