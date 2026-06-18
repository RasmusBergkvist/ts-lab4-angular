# Laboration 4 – Ramschema
Angular-applikationen visar ett ramschema över kurserna på Webbutvecklingsprogrammet. Applikationen hämtar data via HTTP-anrop med hjälp av en service och HttpClient. Det går att filtrera på kurskod och kursnamn, som uppdateras direkt vid sökning. Det går även att sortera i fallande och stigande ordning på kurskod, kursnamn och progression. Databinding används för att uppdatera innehållet på sidan automatiskt utan att den behöver laddas om. Applikationen är en laborationen till kursen DT208G Programmering i TypeScript.

## Url till webbplatsen
https://ts-lab4-angular.netlify.app

## Applikationens konstruktion

### Interface
Applikationen använder ett interface med där datans värde defineras:
```
export interface Course {
    code: string;
    coursename: string;
    progression: string;
    syllabus: string;
}

```

### Service
CourseService ansvarar för att hämta kursdata från ett externt API. HttpClient används för att göra HTTP-anropet och metoden getCourses hämtar datan samt returnerar en array med kurser som ett promise enligt interfacets struktur.

### Komponent
CourseComponent ansvarar för att hämta och visa kursdata från CourseService. Komponenten använder Signals (courses, error, sortBy,  sortDirection och filterText) för att hantera applikationens tillstånd och uppdatera gränssnittet. Kurser kan filtreras (kurskod och kursnamn) och sorteras (kurskod, kursnamn eller progression) i stigande eller fallande ordning. Detta sker via computed-signalen filteredAndSortedCourses. Det finns även en metod som heter changeSort för att ändra sorteringsordningen i rätt kolumn, där signalen sortDirection uppdateras. Komponenten hanterar även fel vid hämtning av data och visar ett felmeddelande om den skulle misslyckas.

### Template
I applikationens template visas datan i tabellformat. Sökfältet använder databinding för att uppdatera inmatningen direkt via signalen filterText. Tabellrubrikerna kurskod, kursnamn och progression är kopplade till metoden changeSort. För att visa rätt sorteringsikoner används @if- och @else-satser. Kurslistan renderas ut i tabellen med en @for-loop  via databinding från computed-signalen filteredAndSortedCourses. Här används även track på kurskoden för att hålla ordning på varje kurs som loopas ut.
