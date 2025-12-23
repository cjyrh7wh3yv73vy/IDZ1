function caesarCipher(str, key, encrypt = true) {
  if (!encrypt) key = -key;
  let result = '';

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    let charCode = char.charCodeAt(0);

    if (char >= 'A' && char <= 'Z') {
      let shiftedCode = charCode + key;
      if (shiftedCode > 90) shiftedCode -= 26;
      if (shiftedCode < 65) shiftedCode += 26;
      result += String.fromCharCode(shiftedCode);

    } else if (char >= 'a' && char <= 'z') {
      let shiftedCode = charCode + key;
      if (shiftedCode > 122) shiftedCode -= 26;
      if (shiftedCode < 97) shiftedCode += 26;
      result += String.fromCharCode(shiftedCode);

    } else if ((char >= 'А' && char <= 'Я') || char === 'Ґ' || char === 'Є' || char === 'І' || char === 'Ї') {
      const ukrUpper = ['А','Б','В','Г','Ґ','Д','Е','Є','Ж','З','И','І','Ї','Й','К','Л','М','Н','О','П','Р','С','Т','У','Ф','Х','Ц','Ч','Ш','Щ','Ь','Ю','Я'];
      let index = ukrUpper.indexOf(char);
      let newIndex = (index + key) % ukrUpper.length;
      if (newIndex < 0) newIndex += ukrUpper.length;
      result += ukrUpper[newIndex];

    } else if ((char >= 'а' && char <= 'я') || char === 'ґ' || char === 'є' || char === 'і' || char === 'ї') {
      const ukrLower = ['а','б','в','г','ґ','д','е','є','ж','з','и','і','ї','й','к','л','м','н','о','п','р','с','т','у','ф','х','ц','ч','ш','щ','ь','ю','я'];
      let index = ukrLower.indexOf(char);
      let newIndex = (index + key) % ukrLower.length;
      if (newIndex < 0) newIndex += ukrLower.length;
      result += ukrLower[newIndex];

    } else {
      result += char;
    }
  }

  return result;
}


function encryptText() {
  const text = document.getElementById('inputText').value;
  const key = parseInt(document.getElementById('key').value);
  if (isNaN(key)) {
    alert('Введіть правильний ключ!');
    return;
  }
  const encrypted = caesarCipher(text, key, true);
  document.getElementById('outputText').value = encrypted;
}

function decryptText() {
  const text = document.getElementById('inputText').value;
  const key = parseInt(document.getElementById('key').value);
  if (isNaN(key)) {
    alert('Введіть правильний ключ!');
    return;
  }
  const decrypted = caesarCipher(text, key, false);
  document.getElementById('outputText').value = decrypted;
}
