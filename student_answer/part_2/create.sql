CREATE TABLE movie (
    movie_id INTEGER PRIMARY KEY AUTOINCREMENT,
    adult NUMERIC NOT NULL DEFAULT 0 CHECK(adult IN (0, 1)),
    budget INTEGER NOT NULL DEFAULT 0 CHECK(budget >= 0),
    original_language TEXT NOT NULL,
    original_title TEXT NOT NULL,
    overview TEXT,
    popularity REAL CHECK(popularity >= 0),
    status TEXT,
    title TEXT NOT NULL,
    vote_average REAL CHECK(vote_average BETWEEN 0 AND 10),
    vote_count INTEGER NOT NULL DEFAULT 0 CHECK(vote_count >= 0)
);

CREATE TABLE movie_genre (
    movie_id INTEGER NOT NULL,
    genre_id INTEGER NOT NULL,
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (genre_id) REFERENCES genre(genre_id),
    PRIMARY KEY (movie_id, genre_id)
);

CREATE TABLE movie_keyword (
    movie_id INTEGER NOT NULL,
    keyword_id INTEGER NOT NULL,
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (keyword_id) REFERENCES keyword(keyword_id),
    PRIMARY KEY (movie_id, keyword_id)
);

CREATE TABLE movie_language (
    movie_id INTEGER NOT NULL,
    language_id INTEGER NOT NULL,
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (language_id) REFERENCES keyword(keyword_id),
    PRIMARY KEY (movie_id, language_id)
);

CREATE TABLE movie_company (
    movie_id INTEGER NOT NULL,
    company_id INTEGER NOT NULL,
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (company_id) REFERENCES production_company(company_id),
    PRIMARY KEY (movie_id, company_id)
);

CREATE TABLE movie_crew (
    movie_id INTEGER NOT NULL,
    department_id INTEGER NOT NULL,
    person_id INTEGER NOT NULL,
    job TEXT NOT NULL,
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (department_id) REFERENCES department(department_id),
    FOREIGN KEY (person_id) REFERENCES person(person_id),
    PRIMARY KEY (movie_id, person_id, job)
);

CREATE TABLE movie_cast (
    movie_cast_id INTEGER PRIMARY KEY AUTOINCREMENT,
    movie_id INTEGER NOT NULL,
    gender_id INTEGER NOT NULL,
    person_id INTEGER NOT NULL,
    character_name TEXT NOT NULL,
    cast_order INTEGER NOT NULL CHECK(cast_order >= 1),
    FOREIGN KEY (movie_id) REFERENCES movie(movie_id),
    FOREIGN KEY (gender_id) REFERENCES gender(gender_id),
    FOREIGN KEY (person_id) REFERENCES person(person_id),
    UNIQUE (movie_id, person_id) --prevents a same person to be added twice
);

CREATE TABLE genre (
    genre_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE keyword (
    keyword_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE language (
    language_id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE CHECK(LENGTH(code) = 2),
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE production_company (
    company_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    origin_country TEXT
);

CREATE TABLE department (
    department_id INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name TEXT NOT NULL UNIQUE
);

CREATE TABLE person (
    person_id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL CHECK(LENGTH(firstName) >= 1),
    lastName TEXT,
    birthDate TEXT,
    popularity REAL CHECK(popularity >= 0),
    gender_id INTEGER NOT NULL,
    FOREIGN KEY (gender_id) REFERENCES gender(gender_id)
);

CREATE TABLE gender (
    gender_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
);

-- UNIQUE, CHECK, DEFAULT