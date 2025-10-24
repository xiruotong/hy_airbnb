import React, {Suspense} from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import store from './store';

import App from '@/App';
import 'normalize.css'
// import './asserts/CSS/index.less'
// import 'antd/dist/antd.less'
import Theme from './asserts/theme';

// 创建 MUI 主题
const muiTheme = createTheme({
  typography: {
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
      fontWeight: 400,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
      fontWeight: 400,
    },
    h1: { fontSize: '2.125rem', fontWeight: 300 },
    h2: { fontSize: '1.5rem', fontWeight: 400 },
    h3: { fontSize: '1.25rem', fontWeight: 400 },
    button: {
      textTransform: 'none',
    },
  },
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
    
    <Provider store={store}>
      {/* <Suspense fallback="loading"> */}
        {/* MUI ThemeProvider 包裹在外面 */}
        <MuiThemeProvider theme={muiTheme}>
          {/* styled-components ThemeProvider 在里面 */}
          <ThemeProvider theme={Theme}>
            <CssBaseline /> {/* 添加 MUI 的基础样式 */}
            <HashRouter>
              <App/>
            </HashRouter>
          </ThemeProvider>
        </MuiThemeProvider>
      {/* </Suspense> */}
    </Provider>
    
  // </React.StrictMode>
);