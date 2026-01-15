let students = []
let id = 1
 
exports.findAll = () =>{
    return students
}
exports.create = (data) => {
    const student = {id: id++, ...data }
    students.push(student)
    return student 
}
exports.findByld = (studentld) => {
    return students.find(student => student.id === studentld);
};
exports.update = (studentld, data) => {
    const index = students.findIndex(student => student.id === studentld);
    if (index === -1) return null;
    student [index] ={
        ...students[index],
        ...data
    };
    return students[index];
};
exports.remove =(studentld)=> {
    const index = students.findLastIndex(student =>
        student.id === studentld);
        if (index === -1) return false;
        students.splice(index,1);
        return true;
}