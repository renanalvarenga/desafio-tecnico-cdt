import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --bg-primary: #f8fafc;
    --bg-card: #ffffff;
    --text-main: #0f172a;
    --text-muted: #64748b;
    --primary: #4f46e5;
    --primary-hover: #4338ca;
    --border: #e2e8f0;
    --error: #ef4444;
  }

  * {
    margin: 0;
    padding: 0;
    box-box: border-box;
    box-sizing: border-box;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }

  body {
    background-color: var(--bg-primary);
    color: var(--text-main);
    padding: 2rem;
    display: flex;
    justify-content: center;
  }

  #root {
    width: 100%;
    max-width: 1200px;
  }
`;