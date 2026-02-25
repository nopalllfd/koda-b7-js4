function categorizeArray(arr) {
  let i = 0;
  let number = 0;
  let string = 0;
  let bool = 0;
  let array = 0;
  let obj = 0;
  let organizeList = ['number', 'string', 'boolean', 'array', 'object'];
  while (i < arr.length) {
    if (!(arr[i] instanceof Object)) {
      let x = 0;
      for (let j = i; j <= arr.length; j++) {
        if (typeof arr[i] == organizeList[x]) {
          console.log(`${arr[i]} adalah ${organizeList[x]}`);
          switch (organizeList[x]) {
            case 'number':
              number++;
              break;
            case 'string':
              string++;
              break;
            case 'boolean':
              bool++;
              break;
          }
        }
        x++;
      }
    }
    if (Array.isArray(arr[i])) {
      console.log(`${arr[i]} adalah array`);
      array++;
    } else if (arr[i] instanceof Object) {
      console.log(`${arr[i]} adalah sebuah object`);
      obj++;
    }
    i++;
  }
  console.log(`Object ada : ${obj}`);
  console.log(`Array ada : ${array}`);
  console.log(`String ada : ${string}`);
  console.log(`Bool ada : ${bool}`);
  console.log(`Number ada : ${number}`);
}

categorizeArray([2024, 'Halo Dunia', true, { nama: 'Nopal', umur: 19 }, [1, 2, 3, 4, 5], -10.5, 'Belajar Coding', false, { status: 'Aktif' }, ['Apel', 'Mangga']]); 
