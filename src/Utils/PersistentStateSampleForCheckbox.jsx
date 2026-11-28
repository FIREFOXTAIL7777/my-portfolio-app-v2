import { useState, useEffect } from 'react';

export default function MethodOne() {
  const [isdark, setIsdark] = useState(
    JSON.parse(localStorage.getItem('isdark')),
  );
  useEffect(() => {
    localStorage.setItem('isdark', JSON.stringify(isdark));
  }, [isdark]);
  return (
    <>
      <input
        type="checkbox"
        checked={isdark}
        onChange={() => setIsdark(!isdark)}
      />
      The value of this checkbox gets saved on browser localStorage
    </>
  );
}

export function MethodTwo() {
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light',
  );

  function handleThemeSwitch(e) {
    if (e.target.checked) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const localTheme = localStorage.getItem('theme');
    document.querySelector('html').setAttribute('data-theme', localTheme);
  }, [theme]);
  return (
    <>
      <input type="checkbox" onChange={handleThemeSwitch} />
      The value of this checkbox gets saved on browser localStorage
    </>
  );
}

export function MethodThree() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light',
  );

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <input
      type="checkbox"
      checked={theme === 'dark'}
      onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
    />
  );
}
