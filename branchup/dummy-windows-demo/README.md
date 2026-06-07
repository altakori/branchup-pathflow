# Dummy Windows Demo

This project is a demonstration of a simple application built using React and TypeScript. It showcases various screens and components that utilize dummy data to simulate a real-world application.

## Project Structure

```
dummy-windows-demo
├── src
│   ├── App.tsx                # Entry point of the application, sets up navigation and layout.
│   ├── screens
│   │   ├── HomeScreen.tsx     # Home screen displaying initial content using dummy data.
│   │   ├── ListScreen.tsx     # List screen that implements a UI to display multiple items.
│   │   ├── DetailScreen.tsx   # Detail screen showing information of a selected item.
│   │   └── ModalScreen.tsx    # Modal screen for additional user interactions.
│   ├── components
│   │   ├── Header.tsx         # Header component with title and navigation buttons.
│   │   ├── WindowCard.tsx     # Component to display each window as a card.
│   │   └── WindowList.tsx     # Component to list multiple windows.
│   ├── navigation
│   │   └── AppNavigator.tsx    # Navigation structure managing transitions between screens.
│   ├── data
│   │   └── dummyData.ts       # Definition of dummy data for the application.
│   ├── hooks
│   │   └── useMockData.ts     # Custom hook for fetching dummy data.
│   └── styles
│       └── global.ts          # Global styles for consistent design across the application.
├── package.json                # npm configuration file listing dependencies and scripts.
├── tsconfig.json              # TypeScript configuration file specifying compiler options.
├── babel.config.js            # Babel configuration file for JavaScript code transformation.
└── README.md                  # Documentation for installation and usage of the project.
```

## Installation

To get started with this project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd dummy-windows-demo
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To run the application, use the following command:

```
npm start
```

This will start the development server and open the application in your default web browser.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.