
# Movie Watchlist

## Table of Contents

1. [Introduction](#introduction)
2. [Background](#background)
3. [Installation](#installation)
4. [Features](#features)
5. [Screenshots](#Screenshots)
7. [License](#license)

## Introduction

Movie watchlist is a react based application that helps you manage, and search for your next movie. Movies are saved on the local storage of your browser.

## Background

This project was built to practice React, state management,react router, local storage and API calls.

## Installation

To run the application

1.  **Clone the repository**

2.  **Install dependencies**
    npm install

3.  **Get your API Key**
    This project requires an API key from [OMDB (Open Movie Database)](http://www.omdbapi.com/apikey.aspx). Go to their site and get a free key.

4.  **Set up your environment variables**
    Create a file named `.env.local` in the root of the project (this file is in the `.gitignore` and won't be pushed to GitHub).

    Inside `.env.local`, add your API key:
    ```
    REACT_APP_OMDB_API_KEY=your_key_goes_here
    ```

5.  **Run the app**
    npm start

## Features 

* Movie searching
* Add to watchlist
* View movies in watchlist
* Remove movies from watchlist


## Screenshots

![App Screenshot](./assets/screenshot.png)
![App Screenshot2](./assets/screenshot2.png)


## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.



