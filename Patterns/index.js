function pattern1(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      row += "*";
    }
    console.log(row);
  }
}

function pattern2(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= i; j++) {
      row += "*";
    }
    console.log(row);
  }
}
function pattern3(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += j;
    }
    console.log(row);
  }
}
function pattern4(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += i;
    }
    console.log(row);
  }
}
function pattern5(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n - i; j++) {
      row += "*";
    }
    console.log(row);
  }
}
function pattern6(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i + 1; j++) {
      row += j;
    }
    console.log(row);
  }
}
function pattern7(n) {
  //space
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i; j++) {
      row += " ";
    }
    //star
    for (let j = 1; j <= i * 2 - 1; j++) {
      row += "*";
    }
    console.log(row);
  }
}
function pattern8(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    //space
    for (let j = 1; j < i; j++) {
      row += " ";
    }
    //star
    for (let j = 1; j <= 2 * n - (i * 2 - 1); j++) {
      row += "*";
    }
    console.log(row);
  }
}
function pattern9(n) {
  //space
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i; j++) {
      row += " ";
    }
    //star
    for (let j = 1; j <= i * 2 - 1; j++) {
      row += "*";
    }
    console.log(row);
  }
  for (let i = 1; i <= n; i++) {
    let row = "";
    //space
    for (let j = 1; j < i; j++) {
      row += " ";
    }
    //star
    for (let j = 1; j <= 2 * n - (i * 2 - 1); j++) {
      row += "*";
    }
    console.log(row);
  }
}
function pattern10(n) {
  let star = 0;
  for (let i = 1; i <= 2 * n - 1; i++) {
    let row = "";
    if (i <= n) {
      star = i;
    } else {
      star = 2 * n - i;
    }
    for (let j = 1; j <= star; j++) {
      row += "*";
    }
    console.log(row);
  }
}
function pattern11(n) {
  for (let i = 1; i <= n; i++) {}
}
function pattern12(n) {
  let space = 2 * n;
  for (let i = 1; i <= n; i++) {
    let row = "";
    //numbers
    for (let j = 1; j <= i; j++) {
      row += j;
    }
    //space
    for (let j = 1; j <= space - i * 2; j++) {
      row += " ";
    }
    //numbers
    for (let j = i; j >= 1; j--) {
      row += j;
    }
    console.log(row);
  }
}
function pattern13(n) {
  let count = 1;
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += count + " ";
      count++;
    }
    console.log(row);
  }
}
function pattern14(n) {
  for (let i = 'A'; i <= 'Z'; i++) {
    console.log(i);
  }
}
pattern14(5);
