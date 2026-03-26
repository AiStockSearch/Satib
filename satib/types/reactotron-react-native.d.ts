declare module 'reactotron-react-native' {
  // Reactotron ships TS types that can break under strict TS + pnpm layouts.
  // For our app we only need runtime integration in dev, so we treat it as `any`.
  const Reactotron: any;
  export default Reactotron;
}

