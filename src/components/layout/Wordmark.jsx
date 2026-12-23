export default function Wordmark() {
  return (
    <svg className="wordmark" viewBox="0 0 174 46" fill="currentColor" aria-hidden="true">
      <g transform="translate(6 0) skewX(-7)">
        {/* The h and n share the same arch. */}
        <path d="M1 42V5L10 2V16Q13 12 19 12C26 12 30 16.6 30 24V42H21V25C21 18 10 18 10 26V42Z" />
        <path d="M33 13H42V29C42 37 53 37 53 29V13H62V29C62 47.5 33 47.5 33 29Z" />
        <path d="M91 13H76C69 13 65 16.6 65 22.5C65 28 69 30 74.5 30.8L80 31.6C83.6 32.1 83.1 35 80 35H65L62 42H79C87 42 91.4 38.6 91.4 32.5C91.4 27.1 87.7 24.9 81.7 24L76 23.1C72.6 22.6 73 20 76.2 20H88Z" />
        <path d="M94 42V26C94 7.5 123 7.5 123 26V42H114V26C114 18 103 18 103 26V42Z" />
        <path d="M126 13H135V42H126Z" />
        <path transform="translate(2 0)" d="M137 13H147L165 42H155Z" />
        <g fill="var(--color-primary)">
          <path d="M126 10V6Q126 1 131 1H136V5Q136 10 131 10Z" />
          <path transform="translate(2 0)" d="M135 42L158 12H152L169 3L168 19L164 16L145 42Z" />
        </g>
      </g>
    </svg>
  );
}
