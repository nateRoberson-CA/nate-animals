//Author: Nate Roberson
//Date: 6/1/2024
//Creates a dropdown menu of animals and displays information about the selected animal when the user selects an option from the dropdown menu.

const select = document.createElement('select');
select.style.fontSize = '23px';
const animals = ['Select an animal...', 'Chicken', 'Cow', 'Pig', 'Duck', 'Horse', 'Wolf', 'Sheep', 'Goat', 'Dog', 'Cat'];


animals.forEach(animal => {
  const option = document.createElement('option');
  option.value = animal.toLowerCase();
  option.textContent = animal;
  select.appendChild(option);
});

const animalFactsContainer = document.getElementById('container');
animalFactsContainer.style.fontSize = '23px';
animalFactsContainer.style.position = 'absolute';
animalFactsContainer.style.top = '10%';
animalFactsContainer.style.left = '10%';
animalFactsContainer.style.right = '10%';
animalFactsContainer.appendChild(select);

const animalInfo = document.createElement('span');
animalFactsContainer.appendChild(animalInfo);

select.addEventListener('change', () => {
  const selectedAnimal = select.value;
switch (selectedAnimal) {
    case 'chicken':      
      animalInfo.textContent = '  Chickens are domesticated birds that are commonly raised for their eggs and meat.';
      break;
    case 'cow':
      animalInfo.textContent = '  Cows are large herbivorous mammals that are often raised for their milk, meat, and leather.';
      break;
    case 'pig':
      animalInfo.textContent = '  Pigs are intelligent and social animals that are commonly raised for their meat.';
      break;
    case 'duck':
      animalInfo.textContent = '  Ducks are waterfowl birds that are known for their distinctive quacking sound and webbed feet.';
      break;
    case 'horse':
      animalInfo.textContent = '  Horses are strong and fast animals that have been domesticated for transportation, work, and sport.';
      break;
    case 'wolf':
      animalInfo.textContent = '  Wolves are wild carnivorous mammals that live in packs and are known for their howling communication.';
      break;
    case 'sheep':
      animalInfo.textContent = '  Sheep are domesticated ruminant animals that are raised for their wool, meat, and milk.';
      break;
    case 'goat':
      animalInfo.textContent = '  Goats are hardy and adaptable animals that are raised for their milk, meat, and fiber.';
      break;
    case 'dog':
      animalInfo.textContent = '  Dogs are domesticated carnivorous mammals that are known for their loyalty and companionship to humans.';
      break;
    case 'cat':
      animalInfo.textContent = '  Cats are small carnivorous mammals that are often kept as pets and are known for their agility and independence.';
      break;
    default:
      animalInfo.textContent = '';
  }
});