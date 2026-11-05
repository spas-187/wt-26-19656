function napraviTablicuMnozenja(n) {
  document.write("<table>");


  document.write("<tr><th>X</th>");
  for (let j = 1; j <= n; j++) {
    document.write("<th>" + j + "</th>");
  }
  document.write("</tr>");


  for (let i = 1; i <= n; i++) {
    if (i % 2 == 0) {
      document.write('<tr class="parni">');
    } else {
      document.write("<tr>");
    }
    document.write("<th>" + i + "</th>");
    for (let j = 1; j <= n; j++) {
      document.write("<td>" + i * j + "</td>");
    }
    document.write("</tr>");
  }

  document.write("</table>");
}