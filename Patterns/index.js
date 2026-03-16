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
  let start = 1;
  for (let i = 1; i <= n; i++) {
    let row = "";
    if (i % 2 == 0) {
      start = 0;
    } else {
      start = 1;
    }
    for (let j = 1; j <= i; j++) {
      row += start;
      start = 1 - start;
    }
    console.log(row);
  }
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
  // console.log(String.fromCharCode(66));
  // console.log(String.fromCharCode(i+65));
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= i; j++) {
      row += String.fromCharCode(j + 65);
    }
    console.log(row);
  }
}
function pattern15(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= n - i - 1; j++) {
      row += String.fromCharCode(j + 65);
    }
    console.log(row);
  }
}
function pattern16(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= i; j++) {
      row += String.fromCharCode(i + 65);
    }
    console.log(row);
  }
}
function pattern17(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i; j++) {
      row += " ";
    }
    let start = 65;
    let breakpoint = Math.floor((2 * i - 1) / 2);
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += String.fromCharCode(start);
      if (j <= breakpoint) {
        start++;
      } else {
        start--;
      }
    }
    console.log(row);
  }
}
function pattern18(n) {
  for (let i = 0; i < n; i++) {
    let row = "";
    // Print characters from ('A' + N - 1 - i) to ('A' + N - 1)
    for (
      let ch = "A".charCodeAt(0) + n - 1 - i;
      ch <= "A".charCodeAt(0) + n - 1;
      ch++
    ) {
      row += String.fromCharCode(ch) + " ";
    }
    console.log(row);
  }
}
function pattern19(n) {
  let space = 0;
  for (let i = 1; i <= n; i++) {
    let row = "";
    //stars
    for (let j = 1; j <= n - i + 1; j++) {
      row += "*";
    }
    //space
    for (let j = 1; j <= space; j++) {
      row += " ";
    }
    //star
    for (let j = 1; j <= n - i + 1; j++) {
      row += "*";
    }
    console.log(row);
    space += 2;
  }
  let sf = n * 2 - 2;
  for (let i = 1; i <= n; i++) {
    let row = "";
    //stars
    for (let j = 1; j <= i; j++) {
      row += "*";
    }
    for (j = 1; j <= sf; j++) {
      row += " ";
    }
    //stars
    for (let j = 1; j <= i; j++) {
      row += "*";
    }
    console.log(`${row}`);
    sf -= 2;
  }
}
function pattern20(n) {
  let start = 0;
  let space = 2 * n - 2;
  for (let i = 1; i <= 2 * n - 1; i++) {
    let row = "";
    if (i <= n) {
      start = i;
    } else {
      start = 2 * n - i;
    }
    //star
    for (let j = 1; j <= start; j++) {
      row += "*";
    }
    //space
    for (let j = 1; j <= space; j++) {
      row += " ";
    }
    //star
    for (let j = 1; j <= start; j++) {
      row += "*";
    }
    console.log(row);
    if (i >= n) {
      space += 2;
    } else {
      space -= 2;
    }
  }
}
function pattern21(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      if (i == 1 || j == 1 || i == n || j == n) {
        row += "*";
      } else {
        row += " ";
      }
    }
    console.log(row);
  }
}
function pattern22(n) {
  for (let i = 0; i < 2 * n - 1; i++) {
    let row = "";
    for (let j = 0; j < 2 * n - 1; j++) {
      // Calculate distance from top
      let top = i;
      // Calculate distance from left
      let left = j;
      // Calculate distance from bottom
      let bottom = 2 * n - 2 - i;
      // Calculate distance from right
      let right = 2 * n - 2 - j;

      // Take the minimum of all four distances
      let minDist = Math.min(top, bottom, left, right);

      // Append number (starts with n at border, decreases inside)
      row += n - minDist + " ";
    }
    console.log(row);
  }
}
pattern22(4);
