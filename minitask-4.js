function categorizeArray(arr) {
  let i = 0;
  let counts = {
    number: 0,
    string: 0,
    boolean: 0,
    array: 0,
    object: 0,
  };
  while (i < arr.length) {
    const type = typeof arr[i];
    if (type === 'number' || type === 'string' || type === 'boolean') {
      console.log(`${arr[i]} adalah ${type}`);
      counts[type]++;
    }
    if (Array.isArray(arr[i])) {
      console.log(`${arr[i]} adalah array`);
      counts.array++;
    } else if (arr[i] instanceof Object) {
      console.log(`${arr[i]} adalah sebuah object`);
      counts.object++;
    }
    i++;
  }
  console.log(`Object ada : ${counts.object}`);
  console.log(`Array ada : ${counts.array}`);
  console.log(`String ada : ${counts.string}`);
  console.log(`Bool ada : ${counts.boolean}`);
  console.log(`Number ada : ${counts.number}`);
}

categorizeArray([2024, 'Halo Dunia', true, { nama: 'Nopal', umur: 19 }, [1, 2, 3, 4, 5], -10.5, 'Belajar Coding', false, { status: 'Aktif' }, ['Apel', 'Mangga']]);
