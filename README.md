# Random User Profile

**An Angular app that fetches a random person from the [randomuser.me](https://randomuser.me) API and shows them as a profile card.**

![Angular](https://img.shields.io/badge/Angular_12-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-B7178C?logo=reactivex&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

**[Live demo](https://randomuserprofile.netlify.app/)**

<!-- Add a screenshot here once you have one, e.g. ![Profile card](docs/screenshot.png) -->

## Features

- Profile card with name, email, phone, state, country and registration date
- Button to load another random profile
- Error toast if the API call fails (ngx-toastr)

## How it works

```mermaid
flowchart LR
    A["AppComponent"] -->|"getUser()"| S["UserService<br/>HttpClient"]
    S -->|"GET"| API["randomuser.me/api"]
    A -->|"user"| C["CardComponent<br/>profile card"]
    C -->|"nextProfile event"| A
```

`UserService` wraps the HTTP call. `AppComponent` subscribes to it and passes the result to `CardComponent` through an `@Input`. The card sends a `nextProfile` event back up through an `@Output` when you ask for another person.

## Getting started

Angular 12 builds best on Node 14 or 16.

```bash
git clone https://github.com/koolgokul22/RandomUserProfile.git
cd RandomUserProfile
npm install
npm start                       # http://localhost:4200
```

## Project structure

```
src/app/
  app.component.ts          loads a user, handles errors
  services/user.service.ts  randomuser.me API call
  card/                     profile card component
```
