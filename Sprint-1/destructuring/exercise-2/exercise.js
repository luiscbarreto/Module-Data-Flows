let hogwarts = [
  {
    firstName: "Harry",
    lastName: "Potter",
    house: "Gryffindor",
    pet: "Owl",
    occupation: "Student",
  },
  {
    firstName: "Ron",
    lastName: "Weasley",
    house: "Gryffindor",
    pet: "Scabbers",
    occupation: "Student",
  },
  {
    firstName: "Hermione",
    lastName: "Granger",
    house: "Gryffindor",
    pet: "Cat",
    occupation: "Student",
  },
  {
    firstName: "Draco",
    lastName: "Malfoy",
    house: "Slytherin",
    pet: null,
    occupation: "Student",
  },
  {
    firstName: "Cedric",
    lastName: "Diggory",
    house: "HufflePuff",
    pet: null,
    occupation: "Student",
  },
  {
    firstName: "Severus",
    lastName: "Snape",
    house: "Slytherin",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Filius",
    lastName: "Flitwick",
    house: "Ravenclaw",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Pomona",
    lastName: "Sprout",
    house: "Hufflepuff",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Minerva",
    lastName: "McGonagall",
    house: "Gryffindor",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Albus",
    lastName: "Dumbledore",
    house: "Gryffindor",
    pet: "Phoenix",
    occupation: "Teacher",
  },
];

function getGryffindorMember(list) {
  const charactersFromGryffindor = [];

  for (const { firstName, lastName, house } of list) {
    if (house === "Gryffindor") {
      charactersFromGryffindor.push(`${firstName} ${lastName}`);
    }
  }
  console.log(charactersFromGryffindor);
}
getGryffindorMember(hogwarts);

function getTeachersWithPets(list) {
  const teachersWithPets = [];

  for (const { firstName, lastName, pet, occupation } of list) {
    if (occupation === "Teacher" && pet !== null) {
      teachersWithPets.push(`${firstName} ${lastName}`);
    }
  }
  console.log(teachersWithPets);
}
getTeachersWithPets(hogwarts);
