let students = {
    Trinity: 90,
    John: 85,
    Darsh: 92
};

for (let name in students) {
    console.log(name + ": " + students[name]);
}