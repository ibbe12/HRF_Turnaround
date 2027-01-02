
      const PT = {
          X: "User Management",
          A: "Task Assignment",
          D: "Dashboard",
          F: "Flight Schedule",
          U: "Duty Time",
          H: "Holidays",
          L: "Leave Management",
          E: "Employee",
          T: "Time & Attendance",
          B: "Data Backup",
        },
        PI = {
          X: "key-outline",
          A: "clipboard-outline",
          D: "stats-chart-outline",
          F: "airplane",
          U: "time-outline",
          H: "flag-outline",
          L: "calendar-outline",
          E: "people-outline",
          T: "finger-print-outline",
          B: "save-outline",
        };
      let CUR = null,
        CT = "A",
        CFM = null;
      const ICONS = {
        airplane:
          '<path d="M186.62 464H160a16 16 0 01-14.57-22.6l64.46-142.25L113.1 297l-35.3 42.77C71.07 348.23 65.7 352 52 352H34.08a17.66 17.66 0 01-14.7-7.06c-2.38-3.21-4.72-8.65-2.44-16.41l19.82-71c.15-.53.33-1.06.53-1.58a.38.38 0 000-.15 14.82 14.82 0 01-.53-1.59l-19.84-71.45c-2.15-7.61.2-12.93 2.56-16.06a16.83 16.83 0 0113.6-6.7H52c10.23 0 20.16 4.59 26 12l34.57 42.05 97.32-1.44-64.44-142A16 16 0 01160 48h26.91a25 25 0 0119.35 9.8l125.05 152 57.77-1.52c4.23-.23 15.95-.31 18.66-.31C463 208 496 225.94 496 256c0 9.46-3.78 27-29.07 38.16-14.93 6.6-34.85 9.94-59.21 9.94-2.68 0-14.37-.08-18.66-.31l-57.76-1.54-125.36 152a25 25 0 01-19.32 9.75z"/>',
        "stats-chart-outline":
          '<rect x="64" y="320" width="48" height="160" rx="8" ry="8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="288" y="224" width="48" height="256" rx="8" ry="8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="400" y="112" width="48" height="368" rx="8" ry="8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="176" y="32" width="48" height="448" rx="8" ry="8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "clipboard-outline":
          '<path d="M336 64h32a48 48 0 0148 48v320a48 48 0 01-48 48H144a48 48 0 01-48-48V112a48 48 0 0148-48h32" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/><rect x="176" y="32" width="160" height="64" rx="26.13" ry="26.13" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/>',
        "calendar-outline":
          '<rect fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32" x="48" y="80" width="416" height="384" rx="48"/><circle cx="296" cy="232" r="24"/><circle cx="376" cy="232" r="24"/><circle cx="296" cy="312" r="24"/><circle cx="376" cy="312" r="24"/><circle cx="136" cy="312" r="24"/><circle cx="216" cy="312" r="24"/><circle cx="136" cy="392" r="24"/><circle cx="216" cy="392" r="24"/><circle cx="296" cy="392" r="24"/><path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32" stroke-linecap="round" d="M128 48v32M384 48v32"/><path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32" d="M464 160H48"/>',
        "save-outline":
          '<path d="M380.93 57.37A32 32 0 00358.3 48H94.22A46.21 46.21 0 0048 94.22v323.56A46.21 46.21 0 0094.22 464h323.56A46.36 46.36 0 00464 417.78V153.7a32 32 0 00-9.37-22.63zM256 416a64 64 0 1164-64 63.92 63.92 0 01-64 64zm48-224H112a16 16 0 01-16-16v-64a16 16 0 0116-16h192a16 16 0 0116 16v64a16 16 0 01-16 16z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "menu-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="32" d="M80 160h352M80 256h352M80 352h352"/>',
        "flash-outline":
          '<path d="M315.27 33L96 304h128l-31.51 173.23a2.36 2.36 0 002.33 2.77h0a2.36 2.36 0 001.89-.95L416 208H288l31.66-173.25a2.45 2.45 0 00-2.44-2.75h0a2.42 2.42 0 00-1.95 1z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "checkmark-circle-outline":
          '<path d="M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="32"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M352 176L217.6 336 160 272"/>',
        "image-outline":
          '<rect x="48" y="80" width="416" height="352" rx="48" ry="48" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/><circle cx="336" cy="176" r="32" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="32"/><path d="M304 335.79l-90.66-90.49a32 32 0 00-43.87-1.3L48 352M224 432l123.34-123.34a32 32 0 0143.11-2L464 368" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "trash-outline":
          '<path d="M112 112l20 320c.95 18.49 14.4 32 32 32h184c17.67 0 30.87-13.51 32-32l20-320" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="32" d="M80 112h352"/><path d="M192 112V72h0a23.93 23.93 0 0124-24h80a23.93 23.93 0 0124 24h0v40M256 176v224M184 176l8 224M328 176l-8 224" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "trash-bin-outline":
          '<path d="M432 144l-28.67 275.74A32 32 0 01371.55 448H140.46a32 32 0 01-31.78-28.26L80 144" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="32" y="64" width="448" height="80" rx="16" ry="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M312 240L200 352M312 352L200 240"/>',
        "create-outline":
          '<path d="M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path d="M459.94 53.25a16.06 16.06 0 00-23.22-.56L424.35 65a8 8 0 000 11.31l11.34 11.32a8 8 0 0011.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38zM399.34 90L218.82 270.2a9 9 0 00-2.31 3.93L208.16 299a3.91 3.91 0 004.86 4.86l24.85-8.35a9 9 0 003.93-2.31L422 112.66a9 9 0 000-12.66l-9.95-10a9 9 0 00-12.71 0z"/>',
        "share-social-outline":
          '<circle cx="128" cy="256" r="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><circle cx="384" cy="112" r="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><circle cx="384" cy="400" r="48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M169.83 279.53l172.34 96.94M342.17 135.53l-172.34 96.94"/>',
        "download-outline":
          '<path d="M336 176h40a40 40 0 0140 40v208a40 40 0 01-40 40H136a40 40 0 01-40-40V216a40 40 0 0140-40h40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M176 272l80 80 80-80M256 48v288"/>',
        "close-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M368 368L144 144M368 144L144 368"/>',
        "chevron-back-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="M328 112L184 256l144 144"/>',
        "chevron-forward-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="M184 112l144 144-144 144"/>',
        "folder-open-outline":
          '<path d="M64 192v-72a40 40 0 0140-40h75.89a40 40 0 0122.19 6.72l27.84 18.56a40 40 0 0022.19 6.72H408a40 40 0 0140 40v40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path d="M479.9 226.55L463.68 392a40 40 0 01-39.93 40H88.25a40 40 0 01-39.93-40L32.1 226.55A32 32 0 0164 192h384.1a32 32 0 0131.8 34.55z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "copy-outline":
          '<rect x="128" y="128" width="336" height="336" rx="57" ry="57" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/><path d="M383.5 128l.5-24a56.16 56.16 0 00-56-56H112a64.19 64.19 0 00-64 64v216a56.16 56.16 0 0056 56h24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "document-text-outline":
          '<path d="M416 221.25V416a48 48 0 01-48 48H144a48 48 0 01-48-48V96a48 48 0 0148-48h98.75a32 32 0 0122.62 9.37l141.26 141.26a32 32 0 019.37 22.62z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/><path d="M256 56v120a32 32 0 0032 32h120M176 288h160M176 368h160" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "warning-outline":
          '<path d="M85.57 446.25h340.86a32 32 0 0028.17-47.17L284.18 82.58c-12.09-22.44-44.27-22.44-56.36 0L57.4 399.08a32 32 0 0028.17 47.17z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path d="M250.26 195.39l5.74 122 5.73-121.95a5.74 5.74 0 00-5.79-6h0a5.74 5.74 0 00-5.68 5.95z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path d="M256 397.25a20 20 0 1120-20 20 20 0 01-20 20z"/>',
        "checkmark-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M416 128L192 384l-96-96"/>',
        "time-outline":
          '<path d="M256 64C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64z" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="32"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M256 128v144h96"/>',
        "shield-checkmark-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336 176L225.2 304 176 255.8"/><path d="M463.1 112.37C373.68 96.33 336.71 84.45 256 48c-80.71 36.45-117.68 48.33-207.1 64.37C32.7 369.13 240.58 457.79 256 464c15.42-6.21 223.3-94.87 207.1-351.63z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "grid-outline":
          '<rect x="48" y="48" width="176" height="176" rx="20" ry="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="288" y="48" width="176" height="176" rx="20" ry="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="48" y="288" width="176" height="176" rx="20" ry="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><rect x="288" y="288" width="176" height="176" rx="20" ry="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "moon-outline":
          '<path d="M160 136c0-30.62 4.51-61.61 16-88C99.57 81.27 48 159.32 48 248c0 119.29 96.71 216 216 216 88.68 0 166.73-51.57 200-128-26.39 11.49-57.38 16-88 16-119.29 0-216-96.71-216-216z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "sunny-outline":
          '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="32" d="M256 48v48M256 416v48M403.08 108.92l-33.94 33.94M142.86 369.14l-33.94 33.94M464 256h-48M96 256H48M403.08 403.08l-33.94-33.94M142.86 142.86l-33.94-33.94"/><circle cx="256" cy="256" r="80" fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="32"/>',
        "partly-sunny-outline":
          '<path d="M90.61 306.85A16.07 16.07 0 00104 293.6C116.09 220.17 169.63 176 232 176c57.93 0 96.62 37.75 112.2 77.74a15.84 15.84 0 0012.2 9.87c50 8.15 91.6 41.54 91.6 99.59 0 59.4-48.6 100.8-108 100.8H106c-49.5 0-90-24.7-90-79.2 0-48.47 38.67-72.22 74.61-77.95z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/><path d="M384.8 271.4a80 80 0 10-123.55-92M464 208h32M336 48v32M222.86 94.86l22.63 22.63M449.14 94.86l-22.63 22.63" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "flag-outline":
          '<path d="M80 464V68.14a8 8 0 014-6.9C91.81 56.66 112.92 48 160 48c64 0 145 48 192 48a199.53 199.53 0 0077.23-15.77 2 2 0 012.77 1.85v219.36a4 4 0 01-2.39 3.65C421.37 308.7 392.33 320 352 320c-48 0-128-32-192-32s-80 16-80 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="32"/>',
        "people-outline":
          '<path d="M402 168c-2.93 40.67-33.1 72-66 72s-63.12-31.32-66-72c-3-42.31 26.37-72 66-72s69 30.46 66 72z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path d="M336 304c-65.17 0-127.84 32.37-143.54 95.41-2.08 8.34 3.15 16.59 11.72 16.59h263.65c8.57 0 13.77-8.25 11.72-16.59C463.85 335.36 401.18 304 336 304z" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="32"/><path d="M200 185.94c-2.34 32.48-26.72 58.06-53 58.06s-50.7-25.57-53-58.06C91.61 152.15 115.34 128 147 128s55.39 24.77 53 57.94z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path d="M206 306c-18.05-8.27-37.93-11.45-59-11.45-52 0-102.1 25.85-114.65 76.2-1.65 6.66 2.53 13.25 9.37 13.25H154" fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="32"/>',
        "finger-print-outline":
          '<path d="M390.42 75.28a10.45 10.45 0 01-5.32-1.44C340.72 50.08 302.35 40 256.35 40c-45.77 0-89.23 11.28-128.76 33.84C122 77 115.11 74.8 111.87 69a12.4 12.4 0 014.63-16.32A281.81 281.81 0 01256.35 16c49.23 0 92.23 11.28 139.39 36.48a12 12 0 014.85 16.08 11.3 11.3 0 01-10.17 6.72zm-330.79 126a11.73 11.73 0 01-6.7-2.16 12.26 12.26 0 01-2.78-16.8c22.89-33.6 52-60 86.69-78.48 72.58-38.84 165.51-39.12 238.32-.24 34.68 18.48 63.8 44.64 86.69 78a12.29 12.29 0 01-2.78 16.8 11.26 11.26 0 01-16.18-2.88c-20.8-30.24-47.15-54-78.36-70.56-66.34-35.28-151.18-35.28-217.29.24-31.44 16.8-57.79 40.8-78.59 71a10 10 0 01-9.02 5.08zM204.1 491a10.66 10.66 0 01-8.09-3.6C175.9 466.48 165 453 149.55 424c-16-29.52-24.27-65.52-24.27-104.16 0-71.28 58.71-129.36 130.84-129.36S387 248.56 387 319.84a11.56 11.56 0 11-23.11 0c0-58.08-48.32-105.36-107.72-105.36S148.4 261.76 148.4 319.84c0 34.56 7.39 66.48 21.49 92.4 14.8 27.6 25 39.36 42.77 58.08a12.67 12.67 0 010 17 12.44 12.44 0 01-8.56 3.68zm165.75-44.4c-27.51 0-51.78-7.2-71.66-21.36a129.1 129.1 0 01-55-105.36 11.57 11.57 0 1123.12 0 104.28 104.28 0 0044.84 85.44c16.41 11.52 35.6 17 58.72 17a147.41 147.41 0 0024-2.4c6.24-1.2 12.25 3.12 13.4 9.84a11.92 11.92 0 01-9.47 13.92 152.28 152.28 0 01-27.95 2.88zM323.38 496a13 13 0 01-3-.48c-36.76-10.56-60.8-24.72-86-50.4-32.37-33.36-50.16-77.76-50.16-125.28 0-38.88 31.9-70.56 71.19-70.56s71.2 31.68 71.2 70.56c0 25.68 21.5 46.56 48.08 46.56s48.08-20.88 48.08-46.56c0-90.48-75.13-163.92-167.59-163.92-65.65 0-125.75 37.92-152.79 96.72-9 19.44-13.64 42.24-13.64 67.2 0 18.72 1.61 48.24 15.48 86.64 2.32 6.24-.69 13.2-6.7 15.36a11.34 11.34 0 01-14.79-7 276.39 276.39 0 01-16.88-95c0-28.8 5.32-55 15.72-77.76 30.75-67 98.94-110.4 173.6-110.4 105.18 0 190.71 84.24 190.71 187.92 0 38.88-31.9 70.56-71.2 70.56s-71.2-31.68-71.2-70.56c.01-25.68-21.49-46.6-48.07-46.6s-48.08 20.88-48.08 46.56c0 41 15.26 79.44 43.23 108.24 22 22.56 43 35 75.59 44.4 6.24 1.68 9.71 8.4 8.09 14.64a11.39 11.39 0 01-10.87 9.16z"/>',
        "log-out-outline":
          '<path d="M304 336v40a40 40 0 01-40 40H104a40 40 0 01-40-40V136a40 40 0 0140-40h152c22.09 0 48 17.91 48 40v40M368 336l80-80-80-80M176 256h256" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>',
        "key-outline":
          '<path d="M218.1 167.17c0 13 0 25.6 4.1 37.4-43.1 50.6-156.9 184.3-167.5 194.5a20.17 20.17 0 00-6.7 15c0 8.5 5.2 16.7 9.6 21.3 6.6 6.9 34.8 33 40 28 15.4-15 18.5-19 24.8-25.2 9.5-9.3-1-28.3 2.3-36s6.8-9.2 12.5-10.4 15.8 2.9 23.7 3c8.3.1 12.8-3.4 19-9.2 5-4.6 8.6-8.9 8.7-15.6.2-9-12.8-20.9-3.1-30.4s23.7 6.2 34 5 22.8-15.5 24.1-21.6-11.7-21.8-9.7-30.7c.7-3 6.8-10 11.4-11s25 6.9 29.6 5.9c5.6-1.2 12.1-7.1 17.4-10.4 15.5 6.7 29.6 9.4 47.7 9.4 68.5 0 124-53.4 124-119.2S408.5 48 340 48s-121.9 53.37-121.9 119.17zM400 144a32 32 0 11-32-32 32 32 0 0132 32z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/>',
        "eye-outline":
          '<path d="M255.66 112c-77.94 0-157.89 45.11-220.83 135.33a16 16 0 00-.27 17.77C82.92 340.8 161.8 400 255.66 400c92.84 0 173.34-59.38 221.79-135.25a16.14 16.14 0 000-17.47C428.89 172.28 347.8 112 255.66 112z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><circle cx="256" cy="256" r="80" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="32"/>',
        "eye-off-outline":
          '<path d="M432 448a15.92 15.92 0 01-11.31-4.69l-352-352a16 16 0 0122.62-22.62l352 352A16 16 0 01432 448zM255.66 384c-41.49 0-81.5-12.28-118.92-36.5-34.07-22-64.74-53.51-88.7-91v-.08c19.94-28.57 41.78-52.73 65.24-72.21a2 2 0 00.14-2.94L93.5 161.38a2 2 0 00-2.71-.12c-24.92 21-48.05 46.76-69.08 76.92a31.92 31.92 0 00-.64 35.54c26.41 41.33 60.4 76.14 98.28 100.65C162 402 207.9 416 255.66 416a239.13 239.13 0 0075.8-12.58 2 2 0 00.77-3.31l-21.58-21.58a4 4 0 00-3.83-1 204.8 204.8 0 01-51.16 6.47zM490.84 238.6c-26.46-40.92-60.79-75.68-99.27-100.53C349 110.55 302 96 255.66 96a227.34 227.34 0 00-74.89 12.83 2 2 0 00-.75 3.31l21.55 21.55a4 4 0 003.88 1 192.82 192.82 0 0150.21-6.69c40.69 0 80.58 12.43 118.55 37 34.71 22.4 65.74 53.88 89.76 91a.13.13 0 010 .16 310.72 310.72 0 01-64.12 72.73 2 2 0 00-.15 2.95l19.9 19.89a2 2 0 002.7.13 343.49 343.49 0 0068.64-78.48 32.2 32.2 0 00-.1-34.78z"/><path d="M256 160a95.88 95.88 0 00-21.37 2.4 2 2 0 00-1 3.38l112.59 112.56a2 2 0 003.38-1A96 96 0 00256 160zM165.78 233.66a2 2 0 00-3.38 1 96 96 0 00115 115 2 2 0 001-3.38z"/>',
      };
      const ic = (n) =>
        `<svg class="i" viewBox="0 0 512 512" aria-hidden="true">${ICONS[n] || ""}</svg>`;
      const STAFF = [
          "Nabeel",
          "Naufal",
          "Falaah",
          "Rilwan",
          "Salim",
          "A.shareef",
          "Moosa",
          "Arushan",
          "Abdulla",
          "Sharaf",
          "Ashfaq",
        ],
        LIC = ["Naufal", "Nabeel", "Falaah"];
      const $ = (i) => document.getElementById(i);
      let H = { seq: 0, last: {} },
        S = {},
        res = null;
      try {
        H = JSON.parse(localStorage.getItem("ta_h")) || H;
        S = JSON.parse(localStorage.getItem("ta_s")) || {};
      } catch (e) {}
      $("date").value = new Date().toISOString().slice(0, 10);
      let LV = [];
      try {
        LV = JSON.parse(localStorage.getItem("ta_lv")) || [];
      } catch (e) {}
      const lr = (n) =>
          LV.some(
            (l) => l.n == n && l.f <= $("date").value && $("date").value <= l.t,
          ),
        isL = (n) => lr(n) || S[n] == "L";
      $("date").onchange = () => {
        drawStaff();
        schOpts();
      };
      function drawStaff() {
        $("staff").innerHTML = STAFF.map(
          (n) =>
            `<div class="st ${isL(n) ? "lv" : ""}"><span>${n}${LIC.includes(n) ? " ★" : ""}</span><select data-n="${n}" ${lr(n) ? "disabled" : ""}><option value="A">Available</option><option value="L" ${isL(n) ? "selected" : ""}>On leave</option></select></div>`,
        ).join("");
        $("cnt").textContent = STAFF.filter((n) => !isL(n)).length;
        document.querySelectorAll("[data-n]").forEach(
          (s) =>
            (s.onchange = () => {
              S[s.dataset.n] = s.value;
              try {
                localStorage.setItem("ta_s", JSON.stringify(S));
              } catch (e) {}
              drawStaff();
            }),
        );
      }
      drawStaff();
      const key = (s, t) => s + "|" + t,
        OFFS = ["I.Rafeeu", "H.Amir", "Faisal", "A.Nabeel", "Shah"];
      function offOrder(excl) {
        const li = {},
          cn = {};
        H.log
          .filter((l) => l.off && l.id != excl)
          .sort((a, b) =>
            a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id,
          )
          .forEach((l, i) => {
            li[l.off] = i;
            cn[l.off] = (cn[l.off] || 0) + 1;
          });
        return OFFS.filter((n) => !lr(n)).sort(
          (p, q) =>
            (li[p] ?? -1) - (li[q] ?? -1) ||
            (cn[p] || 0) - (cn[q] || 0) ||
            OFFS.indexOf(p) - OFFS.indexOf(q),
        );
      }
      const cat = (t) =>
        /^Unload \/ Load Help/.test(t)
          ? "Unload / Load Help"
          : /^Unload \/ Load/.test(t)
            ? "Unload / Load"
            : t;
      function tl(excl) {
        const i = {},
          c = {};
        H.log
          .filter((l) => l.id != excl)
          .sort((a, b) =>
            a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id,
          )
          .forEach((l, k) =>
            [...l.a, ...l.b].forEach((o) =>
              o.staff.forEach((n) => {
                const q = n + "|" + cat(o.task);
                i[q] = k;
                c[q] = (c[q] || 0) + 1;
              }),
            ),
          );
        return { i, c };
      }
      function pickL(pool, task, lic, L) {
        const t = cat(task);
        return (
          pool
            .filter((s) => !lic || LIC.includes(s))
            .sort(
              (p, q) =>
                (L.i[p + "|" + t] ?? -1) - (L.i[q + "|" + t] ?? -1) ||
                (L.c[p + "|" + t] || 0) - (L.c[q + "|" + t] || 0) ||
                STAFF.indexOf(p) - STAFF.indexOf(q),
            )[0] || null
        );
      }
      function build(avail, slots, rest, L) {
        let pool = [...avail],
          out = [];
        for (const sl of slots) {
          const who = pickL(pool, sl.task, sl.lic, L);
          if (who) pool = pool.filter((s) => s != who);
          let e = out.find((o) => o.task == sl.task);
          if (!e) {
            e = { task: sl.task, staff: [], ord: out.length };
            out.push(e);
          }
          e.staff.push(who || "-NONE-");
        }
        if (pool.length) out.push({ task: rest, staff: pool });
        return out;
      }
      function assign() {
        const av = STAFF.filter((n) => !isL(n));
        if (!av.length) {
          alert("No staff available");
          return;
        }

        const atr = $("ac").value.startsWith("ATR");
        const tt = atr
          ? [
              "Chock / Cabin Cleaning",
              "Unload / Load CP 1-2",
              "Unload / Load Help CP 1-2",
              "Unload / Load CP 3-4",
              "Unload / Load Help CP 3-4",
            ]
          : ["Chock / Cabin Cleaning", "Unload / Load", "Unload / Load Help"];
        const pri = atr
          ? [
              "Unload / Load CP 1-2",
              "Unload / Load CP 3-4",
              "Unload / Load Help CP 1-2",
              "Unload / Load Help CP 3-4",
              "Chock / Cabin Cleaning",
            ]
          : [
              "Unload / Load",
              "Unload / Load Help",
              ...(av.length >= 7 ? ["Unload / Load Help"] : []),
              "Chock / Cabin Cleaning",
            ];
        const tr = [
          { task: "Baggage Tractor", lic: 1 },
          ...pri.map((t) => ({ task: t })),
        ];
        const dtv = $("date").value,
          fnv = $("fno").value || "",
          civ = $("ci").value || "",
          same = H.log.find(
            (l) => l.date == dtv && (l.fno || "") == fnv && (l.ci || "") == civ,
          ),
          ex = same ? same.id : 0,
          L = tl(ex),
          b = build(av, tr, "Arrival", L);
        const arrP = (b.find((o) => o.task == "Arrival") || { staff: [] })
            .staff,
          ld = (
            b.find(
              (o) => o.task == (atr ? "Unload / Load CP 1-2" : "Unload / Load"),
            ) || { staff: [] }
          ).staff[0];
        let pl = [...av];
        const a = [],
          add = (task, w) => {
            if (w) pl = pl.filter((q) => q != w);
            let e = a.find((o) => o.task == task);
            if (!e) {
              e = { task, staff: [] };
              a.push(e);
            }
            e.staff.push(w || "-NONE-");
          },
          frm = (task, c0) => {
            const c = c0.filter((q) => pl.includes(q));
            return pickL(c.length ? c : pl, task, 0, L);
          };
        add("Trolley", ld && pl.includes(ld) ? ld : pickL(pl, "Trolley", 0, L));
        add("Counter", frm("Counter", arrP));
        for (let k = 0; k < (av.length >= 9 ? 2 : 1); k++)
          add("Cart Load", frm("Cart Load", arrP));
        ["Sticker", "Machine-In", "Machine-Out"].forEach((t) =>
          add(t, pickL(pl, t, 0, L)),
        );
        if (pl.length) a.push({ task: "Tag", staff: [...pl] });
        const co = [
          "Counter",
          "Tag",
          "Machine-In",
          "Machine-Out",
          "Trolley",
          "Sticker",
          "Cart Load",
        ];
        a.sort((x, y) => co.indexOf(x.task) - co.indexOf(y.task));
        const order = ["Baggage Tractor", ...tt, "GPU"];
        b.push({ task: "GPU", staff: gpuStaff(b) });
        // keep tractor first, then listed order, Arrival last
        b.sort((x, y) => {
          const f = (t) => (t == "Arrival" ? 99 : order.indexOf(t));
          return f(x.task) - f(y.task);
        });
        res = {
          a,
          b,
          saved: 0,
          ord: order,
          sid: same ? same.id : undefined,
          ...offAssign(ex),
        };
        render();
        saveRoster();
      }
      function brief() {
        const v = $("ci").value;
        if (!v) return "—";
        const [h, m] = v.split(":").map(Number),
          t = (h * 60 + m - 20 + 1440) % 1440;
        return (
          String(Math.floor(t / 60)).padStart(2, "0") +
          ":" +
          String(t % 60).padStart(2, "0")
        );
      }
      const RESTS = { a: "Tag", b: "Arrival" },
        CO = [
          "Counter",
          "Tag",
          "Machine-In",
          "Machine-Out",
          "Trolley",
          "Sticker",
          "Cart Load",
        ];
      function fixRest(part) {
        const arr = res[part],
          Rt = RESTS[part],
          used = new Set(
            arr
              .filter((o) => o.task != Rt && o.task != "GPU")
              .flatMap((o) => o.staff),
          );
        const left = STAFF.filter((n) => !isL(n) && !used.has(n)),
          r = arr.find((o) => o.task == Rt);
        if (r) arr.splice(arr.indexOf(r), 1);
        if (left.length) arr.push({ task: Rt, staff: left });
        if (part == "a")
          arr.sort((x, y) => CO.indexOf(x.task) - CO.indexOf(y.task));
        else {
          const f = (t) => (t == Rt ? 99 : res.ord.indexOf(t));
          arr.sort((x, y) => f(x.task) - f(y.task));
        }
      }
      function gpuStaff(b) {
        const g = (t) =>
            (b.find((o) => o.task == t) || { staff: [] }).staff.filter((n) =>
              STAFF.includes(n),
            ),
          atr = b.some((o) => o.task == "Unload / Load CP 1-2"),
          L = atr
            ? [...g("Unload / Load CP 1-2"), ...g("Unload / Load Help CP 1-2")]
            : [...g("Unload / Load Help"), ...g("Unload / Load")];
        return L.filter((n, i, a) => a.indexOf(n) == i).slice(0, 2);
      }
      function fixGPU() {
        const g = res.b.find((o) => o.task == "GPU");
        if (!g) return;
        g.staff = gpuStaff(res.b.filter((o) => o.task != "GPU"));
      }
      function manual(part, task, i, val) {
        const arr = res[part],
          o = arr.find((x) => x.task == task),
          old = o.staff[i];
        if (val == old) return;
        let h = null;
        if (val != "-NONE-")
          for (const x of arr) {
            if (x.task == "GPU" || x.task == RESTS[part]) continue;
            const k = x.staff.indexOf(val);
            if (k >= 0) {
              h = [x, k];
              break;
            }
          }
        if (h) {
          if (
            h[0].task == "Baggage Tractor" &&
            old != "-NONE-" &&
            !LIC.includes(old)
          ) {
            alert(
              "Only licensed staff (Naufal, Nabeel, Falaah) can take Baggage Tractor",
            );
            render();
            return;
          }
          h[0].staff[h[1]] = old;
        }
        o.staff[i] = val;
        fixRest(part);
        fixGPU();
        render();
        saveRoster();
      }
      function render() {
        const av = STAFF.filter((n) => !isL(n));
        const sec = (t, part) =>
          `<div class="card"><div class="sec">${t}</div>${(part == "b" &&
          !res.b.some((o) => o.task == "Arrival")
            ? [...res.b, { task: "Arrival", staff: [] }]
            : res[part]
          )
            .map((o) => {
              const auto = o.task == RESTS[part] || o.task == "GPU";
              const cell = auto
                ? o.staff.join(", ") || "-NONE-"
                : o.staff
                    .map(
                      (s, i) =>
                        `<select data-p="${part}" data-t="${o.task}" data-i="${i}">${["-NONE-", ...av.filter((n) => o.task != "Baggage Tractor" || LIC.includes(n))].map((n) => `<option ${n == s ? "selected" : ""}>${n}</option>`).join("")}</select>`,
                    )
                    .join(" ");
              return `<div class="t"><b>${o.task}${o.task == "GPU" ? ' <small class="lic">(auto)</small>' : auto ? ' <small class="lic">(remaining)</small>' : ""}</b><span>${cell}</span></div>`;
            })
            .join("")}</div>`;
        $("out").innerHTML =
          `<p style="color:#E04B33;font-weight:700;text-align:center">Pre-Flight Briefing: ${brief()}</p><p class="lic" style="text-align:center">Tap a name to assign manually. If that person already has another task, the two swap.</p>` +
          offCard() +
          sec("1 · Check-In Tasks", "a") +
          sec("2 · Flight Turnaround Tasks (" + $("ac").value + ")", "b");
        $("ex").style.display = "flex";
        $("offs").onchange = (e) => setO("off", e.target.value);
        $("adoS").onchange = (e) => setO("ado", e.target.value);
        document
          .querySelectorAll("#out select[data-p]")
          .forEach(
            (e) =>
              (e.onchange = () =>
                manual(e.dataset.p, e.dataset.t, +e.dataset.i, e.value)),
          );
      }
      $("go").onclick = assign;
      function saveRoster() {
        if (!res) return;
        res.saved = 1;
        H.log = H.log || [];
        if (res.sid) H.log = H.log.filter((l) => l.id != res.sid);
        res.sid = Date.now();
        if (res.off) H.last[key(res.off, "OFFICER")] = ++H.seq;
        H.log.push({
          id: res.sid,
          date: $("date").value,
          fno: $("fno").value,
          ac: $("ac").value,
          ci: $("ci").value,
          ar: $("ar").value,
          dp: $("dp").value,
          pax: $("pax").value,
          off: res.off,
          ado: res.ado,
          to: res.to,
          a: res.a,
          b: res.b,
        });
        [...res.a.map((o) => o), ...res.b].forEach((o) =>
          o.staff.forEach((s) => {
            if (STAFF.includes(s)) H.last[key(s, o.task)] = ++H.seq;
          }),
        );
        persist("ta_h", H);
        hist();
        $("savst").textContent =
          "✓ Saved to history automatically · " +
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
      }
      $("save").onclick = () => {
        if (!res) {
          alert("Assign first");
          return;
        }
        saveRoster();
        alert("Saved to history.");
      };
      function wrap(c, t, w) {
        const ws = t.split(" "),
          ls = [];
        let l = "";
        for (const x of ws) {
          if (c.measureText(l + " " + x).width > w && l) {
            ls.push(l);
            l = x;
          } else l = l ? l + " " + x : x;
        }
        ls.push(l);
        return ls;
      }
      function rr(x, a, b, w, h, r) {
        x.beginPath();
        x.moveTo(a + r, b);
        x.arcTo(a + w, b, a + w, b + h, r);
        x.arcTo(a + w, b + h, a, b + h, r);
        x.arcTo(a, b + h, a, b, r);
        x.arcTo(a, b, a + w, b, r);
        x.closePath();
      }
      function jpg() {
        const W = 1080,
          M = 45,
          PD = 36,
          IW = W - 2 * M - 2 * PD,
          m = document.createElement("canvas").getContext("2d"),
          c = document.createElement("canvas"),
          x = c.getContext("2d");
        const U = (t) => {
            t = String(t);
            return t == "-NONE-" || t == "— none —"
              ? "-NONE-"
              : t.toUpperCase();
          },
          blocks = [
            ["CHECK-IN TASKS", res.a],
            [
              "TURNAROUND TASKS",
              res.b.some((o) => o.task == "Arrival")
                ? res.b
                : [...res.b, { task: "Arrival", staff: ["-NONE-"] }],
            ],
          ];
        const av = STAFF.filter((n) => !isL(n)).length,
          lv = STAFF.filter(isL).length;
        m.font = "700 30px sans-serif";
        const lw =
            Math.max(
              ...blocks.flatMap((b) =>
                b[1].map((o) => m.measureText(U(o.task)).width),
              ),
            ) + 30,
          CH = 54,
          GAP = 14;
        const layout = (o) => {
          const L = [[]];
          let cx = 0;
          o.staff.forEach((n) => {
            const w = m.measureText(U(n)).width + 44;
            if (cx + w > IW - lw && L[L.length - 1].length) {
              L.push([]);
              cx = 0;
            }
            L[L.length - 1].push([n, w]);
            cx += w + GAP;
          });
          return L;
        };
        const rh = (o) =>
          Math.max(84, layout(o).length * (CH + GAP) + GAP + 10);
        const hc = [0, 0].map(
          (_, k) => 95 + blocks[k][1].reduce((t, o) => t + rh(o), 0) + 30,
        );
        const HH = 400,
          ex = res.ado || (res.to && res.to.length) ? 70 : 0,
          H2 = 40 + HH + 30 + hc[0] + 30 + hc[1] + 30 + 140 + ex;
        c.width = W;
        c.height = H2;
        const g = x.createLinearGradient(0, 0, 0, H2);
        g.addColorStop(0, "#0f1535");
        g.addColorStop(1, "#1f2750");
        x.fillStyle = g;
        x.fillRect(0, 0, W, H2);
        const card = (y, h) => {
          rr(x, M, y, W - 2 * M, h, 44);
          x.fillStyle = "rgba(255,255,255,0.07)";
          x.fill();
          x.strokeStyle = "rgba(255,255,255,0.18)";
          x.lineWidth = 2;
          x.stroke();
        };
        let y = 40;
        card(y, HH);
        const L0 = M + PD,
          R0 = W - M - PD;
        x.textAlign = "left";
        x.fillStyle = "#fff";
        x.font = "800 68px sans-serif";
        x.fillText(U($("fno").value.trim() || "—"), L0, y + 100);
        x.font = "700 30px sans-serif";
        const ac = U($("ac").value),
          pw = x.measureText(ac).width + 50;
        rr(x, W / 2 - pw / 2 + 30, y + 48, pw, 56, 14);
        x.fillStyle = "rgba(79,195,160,0.25)";
        x.fill();
        x.strokeStyle = "#4fc3a0";
        x.stroke();
        x.fillStyle = "#8fe3c4";
        x.textAlign = "center";
        x.fillText(ac, W / 2 + 30, y + 87);
        x.textAlign = "right";
        x.fillStyle = "#fff";
        x.font = "600 34px sans-serif";
        x.fillText($("date").value.split("-").reverse().join("-"), R0, y + 90);
        x.textAlign = "center";
        x.fillStyle = "#cfd6ea";
        x.font = "600 28px sans-serif";
        x.fillText("TURNAROUND TASK DETAILS", W / 2, y + 150);
        const bx = L0,
          by = y + 175,
          bw = IW,
          bh = 150;
        rr(x, bx, by, bw, bh, 28);
        x.fillStyle = "rgba(8,12,35,0.7)";
        x.fill();
        x.strokeStyle = "rgba(255,255,255,0.15)";
        x.stroke();
        [
          ["CHECK-IN", $("ci").value, "#7f9cff"],
          ["STA", $("ar").value, "#f0983a"],
          ["STD", $("dp").value, "#4ccf6a"],
          ["PAX", $("pax").value, "#f5e62e"],
        ].forEach((q, k) => {
          const cx = bx + bw / 8 + (k * bw) / 4;
          x.fillStyle = "#d0d6ea";
          x.font = "600 26px sans-serif";
          x.fillText(q[0], cx, by + 52);
          x.fillStyle = q[2];
          x.font = "800 46px sans-serif";
          x.fillText(q[1] || "—", cx, by + 112);
          if (k) {
            x.strokeStyle = "rgba(255,255,255,0.15)";
            x.beginPath();
            x.moveTo(bx + (k * bw) / 4, by + 25);
            x.lineTo(bx + (k * bw) / 4, by + bh - 25);
            x.stroke();
          }
        });
        const iy = y + HH - 35;
        x.textAlign = "left";
        x.font = "600 26px sans-serif";
        let cx = L0;
        const item = (col, t, v) => {
          x.fillStyle = col;
          x.beginPath();
          x.arc(cx + 8, iy - 9, 8, 0, 7);
          x.fill();
          x.fillStyle = "#fff";
          x.font = "600 26px sans-serif";
          x.fillText(t, cx + 26, iy);
          cx += 26 + x.measureText(t).width + 10;
          if (v != null) {
            const w = x.measureText(String(v)).width + 22;
            rr(x, cx, iy - 30, w, 40, 10);
            x.fillStyle = "rgba(255,255,255,0.18)";
            x.fill();
            x.fillStyle = "#fff";
            x.fillText(String(v), cx + 11, iy);
            cx += w;
          }
          cx += 26;
        };
        x.fillStyle = "#2fd4c0";
        x.beginPath();
        x.arc(cx + 8, iy - 9, 8, 0, 7);
        x.fill();
        x.fillStyle = "#fff";
        x.font = "600 26px sans-serif";
        x.fillText("OFFICER: ", cx + 26, iy);
        cx += 26 + x.measureText("OFFICER: ").width;
        const on = U(res.off || "—");
        x.fillStyle = "#3fdc6a";
        x.font = "700 26px sans-serif";
        x.fillText(on, cx, iy);
        cx += x.measureText(on).width + 26;
        item("#3fdc6a", "STAFF AVAILABLE", av);
        item("#EF5B45", "STAFF ON LEAVE", lv);
        y += HH + 30;
        blocks.forEach((b, k) => {
          card(y, hc[k]);
          x.textAlign = "center";
          x.fillStyle = "#fff";
          x.font = "800 34px sans-serif";
          x.fillText(b[0], W / 2, y + 60);
          x.strokeStyle = "rgba(255,255,255,0.2)";
          x.lineWidth = 2;
          x.beginPath();
          x.moveTo(L0, y + 82);
          x.lineTo(R0, y + 82);
          x.stroke();
          let ry = y + 95;
          b[1].forEach((o) => {
            const h = rh(o);
            x.textAlign = "left";
            x.fillStyle = "#fff";
            x.font = "700 30px sans-serif";
            x.fillText(U(o.task), L0, ry + 10 + 37);
            layout(o).forEach((ln, li) => {
              let px = L0 + lw;
              ln.forEach(([n, w]) => {
                const py = ry + 10 + li * (CH + GAP);
                rr(x, px, py, w, CH, 14);
                x.fillStyle = "#5d6d96";
                x.fill();
                x.fillStyle = "#fff";
                x.font = "700 30px sans-serif";
                x.textAlign = "center";
                x.fillText(U(n), px + w / 2, py + 37);
                x.textAlign = "left";
                px += w + GAP;
              });
            });
            x.strokeStyle = "rgba(255,255,255,0.12)";
            x.beginPath();
            x.moveTo(L0, ry + h);
            x.lineTo(R0, ry + h);
            x.stroke();
            ry += h;
          });
          y += hc[k] + 30;
        });
        if (ex) {
          const seg = (arr, yy) => {
            x.textAlign = "left";
            const fo = (q) =>
                q[2] ? "800 32px sans-serif" : "700 26px sans-serif",
              mw = (q) => {
                x.font = fo(q);
                return x.measureText(q[0]).width;
              },
              w = arr.reduce((a, q) => a + mw(q), 0);
            let px = W / 2 - w / 2;
            arr.forEach((q) => {
              x.font = fo(q);
              x.fillStyle = q[1];
              x.fillText(q[0], px, yy);
              px += mw(q);
            });
          };
          seg(
            [
              ["ADO: ", "#cfd6ea"],
              [(res.ado || "-NONE-").toUpperCase(), "#fff", 1],
              ["      ·      ", "#cfd6ea"],
              ["T/O: ", "#cfd6ea"],
              ...(res.to && res.to.length
                ? res.to.flatMap((n, i) => [
                    ...(i ? [[", ", "#cfd6ea"]] : []),
                    [n.toUpperCase(), i ? "#fff" : "#EF5B45", 1],
                  ])
                : [["-NONE-", "#fff", 1]]),
            ],
            y + 36,
          );
          y += ex;
        }
        x.textAlign = "center";
        x.font = "800 40px sans-serif";
        const t1 = "PRE-FLIGHT BRIEFING : ",
          t2 = brief(),
          w1 = x.measureText(t1).width,
          w2 = x.measureText(t2).width,
          sx = W / 2 - (w1 + w2) / 2;
        x.textAlign = "left";
        x.fillStyle = "#fff";
        x.fillText(t1, sx, y + 45);
        x.fillStyle = "#F58A74";
        x.fillText(t2, sx + w1, y + 45);
        x.textAlign = "center";
        x.fillStyle = "#EF5B45";
        x.font = "700 26px sans-serif";
        x.fillText("MANDATORY ATTENDANCE", W / 2, y + 90);
        return c;
      }
      let cv = null;
      $("jpg").onclick = () => {
        window.FN = 0;
        cv = jpg();
        $("img").src = cv.toDataURL("image/jpeg", 0.92);
        $("modal").style.display = "block";
      };
      $("cl").onclick = () => ($("modal").style.display = "none");
      const fname = () =>
        (window.FN ||
          "roster-" +
            ($("fno").value || "flight").replace(/\W+/g, "") +
            "-" +
            $("date").value) + ".jpg";
      $("dl").onclick = async () => {
        try {
          const d = window.claude ? await claude.use("downloads") : null;
          if (d) {
            const b = await new Promise((r) =>
              cv.toBlob(r, "image/jpeg", 0.92),
            );
            await d.save({ filename: fname(), data: b });
            return;
          }
        } catch (e) {
          if (e && e.code == "declined") return;
        }
        const a = document.createElement("a");
        a.href = $("img").src;
        a.download = fname();
        a.click();
      };
      $("shr").onclick = () =>
        cv.toBlob(
          async (b) => {
            const f = new File([b], fname(), { type: "image/jpeg" });
            try {
              if (navigator.canShare && navigator.canShare({ files: [f] }))
                await navigator.share({ files: [f] });
              else
                alert(
                  "Sharing not supported here — long-press the image to save.",
                );
            } catch (e) {}
          },
          "image/jpeg",
          0.92,
        );

      H.log = H.log || [];
      const esc = (x) =>
          String(x).replace(
            /[&<>"]/g,
            (c) =>
              ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
          ),
        pad = (n) => String(n).padStart(2, "0"),
        fd = (x) =>
          x.getFullYear() +
          "-" +
          pad(x.getMonth() + 1) +
          "-" +
          pad(x.getDate());
      function rng(p, r) {
        const d = new Date(r + "T00:00:00");
        let s = d,
          e = d;
        if (p == "week") {
          s = new Date(d);
          s.setDate(d.getDate() - ((d.getDay() + 6) % 7));
          e = new Date(s);
          e.setDate(s.getDate() + 6);
        } else if (p == "month") {
          s = new Date(d.getFullYear(), d.getMonth(), 1);
          e = new Date(d.getFullYear(), d.getMonth() + 1, 0);
        } else if (p == "year") {
          s = new Date(d.getFullYear(), 0, 1);
          e = new Date(d.getFullYear(), 11, 31);
        } else if (p == "all") return ["0000", "9999"];
        return [fd(s), fd(e)];
      }
      $("fr").value = fd(new Date());
      const ALLN = [...STAFF, ...OFFS];
      $("fs").innerHTML +=
        `<optgroup label="Staff">${STAFF.map((n) => `<option>${n}</option>`).join("")}</optgroup><optgroup label="Officers">${OFFS.map((n) => `<option>${n}</option>`).join("")}</optgroup>`;
      ["fp", "fr", "fs"].forEach((i) => ($(i).onchange = dash));
      function tab(t) {
        if (!canTab(t)) {
          t = firstTab();
          if (!t) return;
        }
        CT = t;
        ["A", "D", "F", "U", "H", "L", "E", "T", "B", "X"].forEach((k) => {
          $("p" + k).style.display = k == t ? "" : "none";
          $("n" + k).className = k == t ? "on" : "";
        });
        $("sb").classList.remove("o");
        $("ptitle").innerHTML = ic(PI[t]) + " " + PT[t];
        if (t == "D") dash();
        if (t == "L") leaves();
        if (t == "U") uOpen();
        if (t == "H") hol();
        if (t == "X") usr();
        if (t == "F") sch();
        if (t == "A") hist();
        if (t == "E") emp();
        if (t == "T") att();
      }
      ["A", "D", "F", "U", "H", "L", "E", "T", "B", "X"].forEach(
        (k) => ($("n" + k).onclick = () => tab(k)),
      );
      $("mb").onclick = () => $("sb").classList.toggle("o");
      const bar = (l, v, m) =>
        `<div class="bar"><span>${esc(l)}</span><i><u style="width:${(v / m) * 100}%"></u></i><b>${v}</b></div>`;
      function dash() {
        const [s, e] = rng($("fp").value, $("fr").value || fd(new Date())),
          who = $("fs").value;
        const L = H.log
          .filter((l) => l.date >= s && l.date <= e)
          .sort((a, b) => (a.date < b.date ? 1 : -1));
        $("fl").textContent =
          $("fp").value == "all" ? "All records" : s + " → " + e;
        const E = [];
        L.forEach((l) => {
          if (l.off)
            E.push({
              d: l.date,
              f: l.fno,
              part: "Officers",
              t: "Officer",
              n: l.off,
            });
          if (l.ado)
            E.push({
              d: l.date,
              f: l.fno,
              part: "Officers",
              t: "Asst Duty Officer (ADO)",
              n: l.ado,
            });
          (l.to || []).forEach((n, i) =>
            E.push({
              d: l.date,
              f: l.fno,
              part: "Officers",
              t: i ? "Terminal Officer (T/O)" : "T/O red lead",
              n,
            }),
          );
        });
        L.forEach((l) =>
          [
            ["Check-In", l.a],
            ["Turnaround", l.b],
          ].forEach(([part, arr]) =>
            arr.forEach((o) =>
              o.staff.forEach((n) => {
                E.push({ d: l.date, f: l.fno, part, t: o.task, n });
              }),
            ),
          ),
        );
        const F = who == "all" ? E : E.filter((x) => x.n == who),
          cnt = {};
        ALLN.forEach((n) => (cnt[n] = 0));
        F.forEach((x) => cnt[x.n]++);
        const mx = Math.max(1, ...Object.values(cnt)),
          top = ALLN.slice().sort((a, b) => cnt[b] - cnt[a])[0];
        let h = `<div class="g kp">${[
          ["Flights", L.length],
          ["Assignments", F.length],
          ["Tractor jobs", F.filter((x) => x.t == "Baggage Tractor").length],
          ["Most active", F.length ? top + " (" + cnt[top] + ")" : "—"],
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("")}</div>`;
        if (who == "all") {
          h += `<div class="card"><h2>Assignments per staff</h2>${ALLN.map((n) => bar(n, cnt[n], mx)).join("")}</div>`;
          const T = [...new Set(F.map((x) => x.t))],
            M = {};
          let cm = 1;
          F.forEach((x) => {
            const k = x.n + "|" + x.t;
            M[k] = (M[k] || 0) + 1;
            cm = Math.max(cm, M[k]);
          });
          if (T.length)
            h += `<div class="card"><h2>Staff × task</h2><div class="sc"><table class="mx"><tr><th>Staff</th>${T.map((t) => `<th>${esc(t)}</th>`).join("")}</tr>${ALLN.map(
              (n) =>
                `<tr><td>${n}</td>${T.map((t) => {
                  const c = M[n + "|" + t] || 0;
                  return `<td style="background:hsla(30,95%,53%,${(c / cm) * 0.6})">${c || ""}</td>`;
                }).join("")}</tr>`,
            ).join("")}</table></div></div>`;
        } else {
          const tc = {};
          F.forEach((x) => (tc[x.t] = (tc[x.t] || 0) + 1));
          const m = Math.max(1, ...Object.values(tc));
          h += `<div class="card"><h2>${who} · task breakdown</h2>${
            Object.keys(tc)
              .map((t) => bar(t, tc[t], m))
              .join("") || "No records in this period"
          }</div>`;
          if (F.length)
            h += `<div class="card"><h2>${who} · task details</h2><div class="sc"><table><tr><th>Date</th><th>Flight</th><th>Part</th><th>Task</th></tr>${F.sort(
              (a, b) => (a.d < b.d ? 1 : -1),
            )
              .map(
                (x) =>
                  `<tr><td>${x.d}</td><td>${esc(x.f || "—")}</td><td>${x.part}</td><td>${esc(x.t)}</td></tr>`,
              )
              .join("")}</table></div></div>`;
        }
        const oc = {};
        L.forEach((l) => {
          if (l.off) oc[l.off] = (oc[l.off] || 0) + 1;
        });
        const om = Math.max(1, ...Object.values(oc));
        if (who == "all" && Object.keys(oc).length)
          h += `<div class="card"><h2>Officer duty</h2>${Object.keys(oc)
            .map((n) => bar(n, oc[n], om))
            .join("")}</div>`;
        h += `<div class="card"><h2>Saved flights (${L.length})</h2>${L.map((l) => `<details><summary>${l.date} · ${esc(l.fno || "—")} · ${l.ac}</summary>${[...l.a, ...l.b].map((o) => `<div class="t"><b>${esc(o.task)}</b><span>${esc(o.staff.join(", "))}</span></div>`).join("")}<button class="del" data-ed="${l.id}">${ic("create-outline")} Edit</button> <button class="del" data-del="${l.id}">${ic("trash-outline")} Delete</button></details>`).join("") || "No saved flights"}</div>`;
        $("dc").innerHTML = h;
        document.querySelectorAll("[data-del]").forEach(
          (b) =>
            (b.onclick = () =>
              ask(
                "Delete this saved flight record? This cannot be undone.",
                () => {
                  H.log = H.log.filter((l) => l.id != b.dataset.del);
                  persist("ta_h", H);
                  dash();
                },
              )),
        );
      }

      const svL = () => {
        persist("ta_lv", LV);
      };
      $("ls").innerHTML =
        `<optgroup label="Staff">${STAFF.map((n) => `<option>${n}</option>`).join("")}</optgroup><optgroup label="Officers">${OFFS.map((n) => `<option>${n}</option>`).join("")}</optgroup>`;
      $("lf").value = $("lt").value = fd(new Date());
      $("la").onclick = () => {
        if (!$("lf").value || !$("lt").value || $("lt").value < $("lf").value) {
          alert("Please check the dates");
          return;
        }
        if (
          overlap($("ls").value, $("lf").value, $("lt").value, LEDIT).length
        ) {
          ltot();
          return;
        }
        const rec = {
            id: LEDIT || Date.now(),
            n: $("ls").value,
            f: $("lf").value,
            t: $("lt").value,
            note: $("ln").value,
            type: $("lty").value,
          },
          lk = LEDIT ? LV.findIndex((x) => x.id == LEDIT) : -1;
        if (lk >= 0) {
          const o = LV[lk];
          rec.form = o.form;
          rec.formDate = o.formDate;
          aud(
            "Updated",
            rec,
            "was " + (o.type || "Annual Leave") + " " + o.f + " → " + o.t,
          );
          LV[lk] = rec;
        } else {
          LV.push(rec);
          aud("Applied", rec, rec.note || "");
        }
        lEditEnd();
        $("ln").value = "";
        svL();
        leaves();
        drawStaff();
      };
      function leaves() {
        cal();
        bal();
        ltot();
        ftr();
        ldb();
        lplan();
        lpol();
        lhist();
        const td = fd(new Date());
        $("ll").innerHTML =
          LV.slice()
            .sort((a, b) => (a.f < b.f ? 1 : -1))
            .map(
              (l) =>
                `<div class="t"><b>${esc(l.n)}<br><small class="lic">${esc(l.type || "Annual Leave")} · ${l.f} → ${l.t} · ${cdays(l.f, l.t, l.type || "Annual Leave")} day${cdays(l.f, l.t, l.type || "Annual Leave") == 1 ? "" : "s"}${l.note ? " · " + esc(l.note) : ""}${l.f <= td && td <= l.t ? " · ON LEAVE NOW" : ""}${trk(l) ? (l.form ? " · Form submitted" : " · Form not submitted") : ""}</small></b><span><button class="del" data-le="${l.id}">${ic("create-outline")} Edit</button><button class="del" data-lv="${l.id}">${ic("trash-outline")} Delete</button></span></div>`,
            )
            .join("") || "No leave records";
        document.querySelectorAll("[data-lv]").forEach(
          (b) =>
            (b.onclick = () => {
              const l0 = LV.find((x) => x.id == b.dataset.lv);
              ask(
                "Delete this leave" +
                  (l0
                    ? " for " +
                      l0.n +
                      " (" +
                      (l0.type || "Annual Leave") +
                      ", " +
                      l0.f +
                      " → " +
                      l0.t +
                      ")"
                    : "") +
                  "? This cannot be undone.",
                () => {
                  if (l0) aud("Deleted", l0, "");
                  LV = LV.filter((l) => l.id != b.dataset.lv);
                  svL();
                  leaves();
                  drawStaff();
                },
              );
            }),
        );
      }

      function ordFor(ac) {
        return [
          "Baggage Tractor",
          "Chock / Cabin Cleaning",
          ...(ac.startsWith("ATR")
            ? [
                "Unload / Load CP 1-2",
                "Unload / Load Help CP 1-2",
                "Unload / Load CP 3-4",
                "Unload / Load Help CP 3-4",
              ]
            : ["Unload / Load", "Unload / Load Help"]),
          "GPU",
        ];
      }
      function editFlight(id) {
        const l = H.log.find((x) => x.id == id);
        if (!l) return;
        $("date").value = l.date;
        $("fno").value = l.fno || "";
        $("ac").value = { ATR: "ATR-72", Dash: "DH-300" }[l.ac] || l.ac;
        $("ci").value = l.ci || "";
        $("ar").value = l.ar || "";
        $("dp").value = l.dp || "";
        $("pax").value = l.pax || "";
        drawStaff();
        res = {
          a: JSON.parse(JSON.stringify(l.a).replace(/— none —/g, "-NONE-")),
          b: JSON.parse(JSON.stringify(l.b).replace(/— none —/g, "-NONE-")),
          saved: 0,
          sid: l.id,
          off: l.off || "",
          ado: l.ado || "",
          to: l.to || [],
          ord: ordFor($("ac").value),
        };
        tab("A");
        render();
        window.scrollTo(0, 0);
        alert(
          "Flight loaded for editing. Change the details or tasks, then press Confirm & Save History to update this record.",
        );
      }
      $("dc").onclick = (e) => {
        const b = e.target.closest("[data-ed]");
        if (b) editFlight(b.dataset.ed);
      };
      $("ci").onchange = () => {
        const v = $("ci").value;
        if (!v) return;
        const [h, m] = v.split(":").map(Number),
          f = (d) => {
            const t = (h * 60 + m + d) % 1440;
            return (
              String(Math.floor(t / 60)).padStart(2, "0") +
              ":" +
              String(t % 60).padStart(2, "0")
            );
          };
        $("ar").value = f(90);
        $("dp").value = f(120);
      };

      const PAL = [
        "#F8C8C4",
        "#CFE8C9",
        "#C5D5F2",
        "#FBD9B5",
        "#DCC8EE",
        "#BFE3E0",
        "#F6C6E3",
        "#E3D2BE",
        "#E8E5A8",
        "#BCD9E6",
        "#F0C6C6",
        "#C9CBEA",
        "#F7E3A8",
        "#D3DDF7",
        "#C4E6D2",
        "#F2CDB0",
      ];
      const colr = (n) => PAL[Math.max(0, ALLR.indexOf(n)) % PAL.length];
      let cm = new Date(),
        sel = fd(new Date());
      cm.setDate(1);
      function cal() {
        const y = cm.getFullYear(),
          mo = cm.getMonth(),
          first = (new Date(y, mo, 1).getDay() + 6) % 7,
          dim = new Date(y, mo + 1, 0).getDate(),
          td = fd(new Date());
        let h = `<div class="row" style="align-items:center"><button class="s" id="cp" style="flex:0 0 52px">${ic("chevron-back-outline")}</button><b style="flex:3;text-align:center">${cm.toLocaleString("en", { month: "long" })} ${y}</b><button class="s" id="cn" style="flex:0 0 52px">${ic("chevron-forward-outline")}</button></div><div class="cal">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<small class="lic">${d}</small>`).join("")}`;
        for (let i = 0; i < first; i++) h += "<div></div>";
        for (let d = 1; d <= dim; d++) {
          const ds = y + "-" + pad(mo + 1) + "-" + pad(d),
            ls = LV.filter((l) => l.f <= ds && ds <= l.t);
          h += `<div class="cd ${ds == td ? "td" : ""} ${ds == sel ? "sl" : ""}" data-d="${ds}"><span>${d}</span>${ls.length ? `<em>${ls.length}</em>` : ""}${ls.map((l) => `<div class="nm" style="background:${colr(l.n)}">${esc(l.n)}</div>`).join("")}</div>`;
        }
        const sl = LV.filter((l) => l.f <= sel && sel <= l.t);
        h +=
          `</div><h2 style="margin-top:14px">On leave · ${sel}</h2>` +
          (sl
            .map(
              (l) =>
                `<div class="t"><b><i class="dot" style="background:${colr(l.n)}"></i> ${esc(l.n)}</b><span>${esc(l.type || "Annual Leave")} · ${l.f} → ${l.t}${l.note ? " · " + esc(l.note) : ""}</span></div>`,
            )
            .join("") || "<p class='lic'>Nobody on leave</p>");
        $("lc").innerHTML = h;
        $("cp").onclick = () => {
          cm = new Date(y, mo - 1, 1);
          cal();
        };
        $("cn").onclick = () => {
          cm = new Date(y, mo + 1, 1);
          cal();
        };
        document.querySelectorAll("[data-d]").forEach(
          (e) =>
            (e.onclick = () => {
              sel = e.dataset.d;
              $("lf").value = $("lt").value = sel;
              cal();
              ltot();
            }),
        );
      }

      let META = { last: "", changes: 0 };
      try {
        META = JSON.parse(localStorage.getItem("ta_meta")) || META;
      } catch (e) {}
      const svM = () => {
        try {
          localStorage.setItem("ta_meta", JSON.stringify(META));
        } catch (e) {}
      };
      function persist(k, v) {
        try {
          localStorage.setItem(k, JSON.stringify(v));
        } catch (e) {}
        META.changes++;
        svM();
        bk();
      }
      function bk() {
        const t = META.changes
          ? `${ic("warning-outline")} ${META.changes} change(s) not backed up`
          : META.last
            ? `${ic("checkmark-outline")} Backed up`
            : "";
        $("sbw").innerHTML = t;
        $("sbw").style.color = META.changes ? "#d97706" : "";
        $("bkst").textContent =
          (META.last ? "Last backup: " + META.last : "No backup saved yet") +
          " · Changes since last backup: " +
          META.changes;
        $("wipe").style.display = !H.log.length && !LV.length ? "" : "none";
      }
      $("wgo").onclick = () => tab("B");
      async function saveFile(name, text, mime) {
        try {
          const d = window.claude ? await claude.use("downloads") : null;
          if (d) {
            await d.save({ filename: name, data: text });
            return "saved";
          }
        } catch (e) {
          if (e && e.code == "declined") return "declined";
        }
        try {
          const f = new File([text], name, { type: mime });
          if (navigator.canShare && navigator.canShare({ files: [f] })) {
            await navigator.share({ files: [f] });
            return "shared";
          }
        } catch (e) {
          if (e && e.name == "AbortError") return "declined";
        }
        try {
          const u = URL.createObjectURL(new Blob([text], { type: mime })),
            a = document.createElement("a");
          a.href = u;
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(u), 4000);
          return "link";
        } catch (e) {}
        return "none";
      }
      const bkData = () =>
        JSON.stringify({
          app: "ta",
          v: 1,
          saved: new Date().toISOString(),
          H,
          S,
          LV,
          JD,
          ROS,
          MO,
          XF,
          HOL,
          EMP,
          ATT,
          SCH,
          SHF,
          CORR,
          AUD,
          POL,
        });
      $("bkb").onclick = async () => {
        const name = "turnaround-backup-" + fd(new Date()) + ".json",
          r = await saveFile(name, bkData(), "application/json");
        if (r == "declined") {
          $("bkm").textContent = "Backup cancelled.";
          return;
        }
        if (r == "none" || r == "link") {
          $("bkm").textContent =
            r == "link"
              ? "Download started. If no file appears on your device, use “Copy Backup Text” below and paste it into a note or message to yourself."
              : "This view can't save files. Use “Copy Backup Text” below instead.";
          return;
        }
        META.last = new Date().toLocaleString();
        META.changes = 0;
        svM();
        bk();
        $("bkm").textContent = "Backup saved: " + name;
      };
      $("bkc").onclick = async () => {
        const t = bkData();
        $("bkt").style.display = "block";
        $("bkt").value = t;
        $("bkt").focus();
        $("bkt").select();
        try {
          await navigator.clipboard.writeText(t);
          $("bkm").textContent =
            "Backup text copied. Paste it into a note, email or message to yourself and keep it safe.";
        } catch (e) {
          $("bkm").textContent =
            "Select all the text below, copy it, and keep it safe (note, email or message to yourself).";
        }
        META.last = new Date().toLocaleString();
        META.changes = 0;
        svM();
        bk();
      };
      function merge(d, label) {
        try {
          if (d.app != "ta" || !d.H) throw 0;
          const ids = new Set(H.log.map((l) => l.id));
          let n = 0;
          (d.H.log || []).forEach((l) => {
            if (!ids.has(l.id)) {
              H.log.push(l);
              n++;
            }
          });
          Object.entries(d.H.last || {}).forEach(([k, v]) => {
            if (!(k in H.last) || H.last[k] < v) H.last[k] = v;
          });
          H.seq = Math.max(H.seq || 0, d.H.seq || 0);
          const li = new Set(LV.map((l) => l.id));
          let m2 = 0;
          (d.LV || []).forEach((l) => {
            if (!li.has(l.id)) {
              LV.push(l);
              m2++;
            }
          });
          Object.entries(d.JD || {}).forEach(([k, v]) => {
            if (!JD[k]) JD[k] = v;
          });
          Object.entries(d.ROS || {}).forEach(([k, v]) => {
            if (!ROS[k]) ROS[k] = v;
          });
          persist("ta_ros", ROS);
          Object.entries(d.MO || {}).forEach(([k, v]) => {
            if (!MO[k]) MO[k] = v;
          });
          persist("ta_mo", MO);
          Object.entries(d.XF || {}).forEach(([k, v]) => {
            if (!XF[k]) XF[k] = v;
          });
          persist("ta_xf", XF);
          Object.entries(d.HOL || {}).forEach(([k, v]) => {
            if (!HOL[k]) HOL[k] = v;
          });
          persist("ta_hol", HOL);
          (d.EMP || []).forEach((e) => {
            if (!EMP.some((x) => x.key == e.key)) EMP.push(mig(e));
          });
          Object.entries(d.ATT || {}).forEach(([dt, o]) => {
            const day = ATT[dt] || (ATT[dt] = {});
            Object.entries(o).forEach(([k, r]) => {
              if (!day[k]) day[k] = r;
            });
          });
          persist("ta_emp", EMP);
          persist("ta_att", ATT);
          (d.SCH || []).forEach((f) => {
            if (!SCH.some((x) => x.id == f.id)) SCH.push(f);
          });
          persist("ta_sch", SCH);
          if (d.SHF) {
            SHF = Object.assign({}, SHF, d.SHF);
            persist("ta_shf", SHF);
          }
          (d.CORR || []).forEach((c) => {
            if (!CORR.some((x) => x.id == c.id)) CORR.push(c);
          });
          persist("ta_cor", CORR);
          (d.AUD || []).forEach((a) => {
            if (!AUD.some((x) => x.id == a.id)) AUD.push(a);
          });
          persist("ta_aud", AUD);
          if (d.POL) {
            POL = Object.assign({}, POL, d.POL);
            persist("ta_pol", POL);
            applyPol();
          }
          syncAll();
          schOpts();
          persist("ta_jd", JD);
          persist("ta_h", H);
          persist("ta_lv", LV);
          META.changes = 0;
          svM();
          bk();
          drawStaff();
          $("bkm").textContent =
            `Restored ${n} flight(s) and ${m2} leave record(s) from ${label}.`;
        } catch (x) {
          $("bkm").textContent = "That isn't a valid backup.";
        }
      }
      $("bkr").onclick = () => $("bkf").click();
      $("bkf").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        try {
          merge(JSON.parse(await f.text()), f.name);
        } catch (x) {
          $("bkm").textContent = "That isn't a valid backup.";
        }
        e.target.value = "";
      };
      $("bkp").onclick = () => {
        try {
          merge(JSON.parse($("bkpaste").value.trim()), "pasted text");
          $("bkpaste").value = "";
        } catch (x) {
          $("bkm").textContent = "That isn't a valid backup.";
        }
      };
      bk();
      $("ptabs").onclick = (e) => {
        const b = e.target.closest("[data-p]");
        if (!b) return;
        $("fp").value = b.dataset.p;
        [...$("ptabs").children].forEach((x) =>
          x.classList.toggle("on", x == b),
        );
        dash();
      };
      document.querySelectorAll("[data-ic]").forEach((e) => {
        e.innerHTML = ic(e.dataset.ic);
        e.style.display = "contents";
      });

      let JD = {};
      try {
        JD = JSON.parse(localStorage.getItem("ta_jd")) || {};
      } catch (e) {}
      const LT = { "Annual Leave": 30, FRL: 10, SL: 15, SLM: 15 };
      function cyc(jd, ref) {
        const j = new Date(jd + "T00:00:00"),
          r = new Date(ref + "T00:00:00");
        let st = new Date(r.getFullYear(), j.getMonth(), j.getDate());
        if (st > r)
          st = new Date(r.getFullYear() - 1, j.getMonth(), j.getDate());
        if (r < j) st = j;
        return [
          fd(st),
          fd(new Date(st.getFullYear() + 1, st.getMonth(), st.getDate() - 1)),
        ];
      }
      function used(n, t, cs, ce) {
        return LV.filter(
          (l) => l.n == n && (l.type || "Annual Leave") == t,
        ).reduce((a, l) => {
          const s0 = l.f > cs ? l.f : cs,
            e0 = l.t < ce ? l.t : ce;
          if (s0 > e0) return a;
          let c = 0;
          for (
            let d = new Date(s0 + "T00:00:00"),
              end = new Date(e0 + "T00:00:00");
            d <= end;
            d.setDate(d.getDate() + 1)
          ) {
            if (t == "Annual Leave" && (d.getDay() == 5 || HOL[fd(d)]))
              continue;
            c++;
          }
          return a + c;
        }, 0);
      }
      function bal() {
        const ref = fd(new Date()),
          ks = Object.keys(LT);
        $("lbal").innerHTML =
          `<table><tr><th>Name</th><th>Join date</th><th>Leave year</th>${ks.map((k) => `<th>${k}<br><small class="lic">${k == "Annual Leave" ? LT[k] + " days · " + POL.svcAnnual + " after " + POL.svcYears + " yrs" : LT[k] + " days"}</small></th>`).join("")}</tr>` +
          ALLR.map((n) => {
            const jd = JD[n] || "";
            let c = "",
              cells;
            if (jd) {
              const [cs, ce] = cyc(jd, ref),
                yrs = Math.max(0, +cs.slice(0, 4) - +jd.slice(0, 4));
              c =
                cs +
                " → " +
                ce +
                `<br>Service: ${yrs} yr${yrs == 1 ? "" : "s"}`;
              cells = ks
                .map((k) => {
                  const tot =
                      k == "Annual Leave" && yrs >= POL.svcYears
                        ? POL.svcAnnual
                        : LT[k],
                    u = used(n, k, cs, ce),
                    r = tot - u;
                  return `<td style="font-weight:600;${r < 0 ? "color:#E04B33" : ""}">${r}<br><small class="lic">${u} used · of ${tot}</small></td>`;
                })
                .join("");
            } else cells = ks.map(() => `<td class="lic">—</td>`).join("");
            return `<tr><td>${esc(n)}</td><td><input type="date" data-jd="${esc(n)}" value="${jd}" style="height:32px;font-size:12px;min-width:130px"></td><td class="lic">${c || "Set join date"}</td>${cells}</tr>`;
          }).join("") +
          "</table>";
        document.querySelectorAll("[data-jd]").forEach(
          (i) =>
            (i.onchange = () => {
              JD[i.dataset.jd] = i.value;
              persist("ta_jd", JD);
              const xe = EMP && EMP.find((e) => ref(e) == i.dataset.jd);
              if (xe) {
                xe.join = i.value;
                persist("ta_emp", EMP);
              }
              bal();
            }),
        );
      }

      const SEC = [
          "Ahmed Shaan",
          "Ahmed Rasheed",
          "Ameen Faisal",
          "Ismail Ahmed",
          "Ahmed Hassan",
          "Abdulla Yoosuf",
          "Ahmed Shain Zubairu",
          "Ahmed Akram",
          "Ibrahim khaleel",
        ],
        SN = {
          "Ahmed Shaan": "Shaan",
          "Ahmed Rasheed": "A.Rasheed",
          "Ameen Faisal": "Ameen",
          "Ismail Ahmed": "Ismail",
          "Ahmed Hassan": "A. Hassan",
          "Abdulla Yoosuf": "Abdulla",
          "Ahmed Shain Zubairu": "Shain",
          "Ahmed Akram": "Akram",
          "Ibrahim khaleel": "Khaleel",
        };
      let ROS = {};
      try {
        ROS = JSON.parse(localStorage.getItem("ta_ros")) || {};
      } catch (e) {}
      if (!ROS["2026-10"]) {
        const w = (q, k) => q.repeat(k).split(""),
          P = {
            "Ahmed Shaan": "MMNNOEEMMNNNOEMMMNNOEMMMNNOE".split(""),
            "Ahmed Rasheed": [
              "N",
              ...Array(11).fill("AL"),
              ..."MEMMMNNOEMMMNNOE",
            ],
            "Ameen Faisal": w("OEEMNNN", 4),
            "Ismail Ahmed": w("EMNOEEM", 4),
            "Ahmed Hassan": [
              ...Array(6).fill("AL"),
              ..."MMNNOEEMMNNOEEMMNNOEEM",
            ],
            "Abdulla Yoosuf": w("EEMNNOE", 4),
            "Ahmed Shain Zubairu": w("NOEMMNN", 4),
            "Ahmed Akram": w("MNOEEMM", 4),
            "Ibrahim khaleel": w("NNOEMMN", 4),
          },
          r = {};
        Object.keys(P).forEach((n) => (r[n] = ["", "", ...P[n], ""]));
        ROS["2026-10"] = r;
      }
      const hm = (m) => {
          m = ((m % 1440) + 1440) % 1440;
          return pad((m / 60) | 0) + ":" + pad(m % 60);
        },
        tmin = (v) => (v ? +v.slice(0, 2) * 60 + +v.slice(3, 5) : null);
      function uOpen() {
        $("ud").value = $("date").value || fd(new Date());
        $("uf").value = $("fno").value;
        $("uac").value = $("ac").value;
        $("uc").value = $("ci").value;
        $("ua").value = $("ar").value;
        $("us").value = $("dp").value;
        duty();
      }
      function uPush() {
        $("date").value = $("ud").value;
        $("fno").value = $("uf").value;
        $("ac").value = $("uac").value;
        $("ci").value = $("uc").value;
        $("ar").value = $("ua").value;
        $("dp").value = $("us").value;
        drawStaff();
        schOpts();
      }
      ["ud", "uf", "ua", "us", "un", "ur", "uac", "usch"].forEach(
        (i) =>
          ($(i).oninput = $(i).onchange =
            () => {
              uPush();
              duty();
            }),
      );
      $("uc").onchange = () => {
        const m = tmin($("uc").value);
        if (m != null) {
          $("ua").value = hm(m + 90);
          $("us").value = hm(m + 120);
        }
        uPush();
        duty();
      };
      const CL = [
        "#FFB020",
        "#4ADE80",
        "#38BDF8",
        "#F472B6",
        "#C084FC",
        "#FB7185",
        "#2DD4BF",
      ];
      let MO = {};
      try {
        MO = JSON.parse(localStorage.getItem("ta_mo")) || {};
      } catch (e) {}
      function duty(skip) {
        const d = $("ud").value || fd(new Date()),
          wd = new Date(d + "T00:00:00").getDay(),
          FLs = $("un").checked ? [] : flights(d),
          sd = FLs.map((f) => tmin(f.std)).filter((v) => v != null),
          std = sd.length ? Math.max(...sd) : null,
          mo = MO[d] || {};
        let f = [360, 840];
        if (std != null) {
          const fin = Math.ceil((std + 60) / 60) * 60;
          f = std < 840 ? [360, Math.max(840, fin)] : [fin - 480, fin];
        }
        const base = [
          ["ARFF / EMT", f],
          ["OPS", f],
          ["SAFETY", f],
          ["AIRFIELD", f],
          ["HANDS", f],
          ["CLEANING & GARDENING", f],
          ["AIRPORT OFFICE", [480, 960], 1],
          ["MAINTENANCE", wd == 6 ? f : [360, 840], 1],
          ["SECURITY NIGHT", shr("N")],
          ["SECURITY DAY", shr("M")],
          ["SECURITY EVENING", shr("E")],
        ];
        const rg = (r) => hm(r[0]) + " - " + hm(r[1]),
          col = {};
        let k = 0;
        const cc = (t) => col[t] || (col[t] = CL[k++ % CL.length]);
        const rows = base.map((x, i) => {
          const o = i < 8 && mo[x[0]];
          const mn = o && o.s && o.e;
          return [
            x[0],
            mn ? [tmin(o.s), tmin(o.e)] : x[1],
            x[2],
            x[0] == "AIRPORT OFFICE" && !mn
              ? HOL[d]
                ? "PH"
                : wd == 5 || wd == 6
                  ? "OFF"
                  : ""
              : "",
          ];
        });
        const DP = rows.slice(0, 8).map((x) => {
            const t = x[3] || rg(x[1]);
            return [
              x[0],
              t,
              x[2],
              cc(t),
              (mo[x[0]] || {}).note || "",
              (mo[x[0]] || {}).note2 || "",
            ];
          }),
          sh = [
            ["N", "moon-outline"],
            ["M", "sunny-outline"],
            ["E", "partly-sunny-outline"],
          ].map((x, i) => {
            const t = rg(rows[8 + i][1]);
            return [x[0], x[1], t, cc(t)];
          });
        const R = ROS[d.slice(0, 7)],
          dy = +d.slice(8),
          g = { N: [], M: [], E: [] };
        if (R)
          SEC.forEach((n) => {
            const c = (R[n] || [])[dy - 1];
            if (g[c]) g[c].push(SN[n]);
          });
        const now = new Date(),
          nm = now.getHours() * 60 + now.getMinutes(),
          live = d == fd(now),
          act = nm < 480 ? "N" : nm < 960 ? "M" : "E",
          has = Object.values(g).some((a) => a.length);
        const dt = new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          nf = std == null,
          tv = (x) => (nf ? "--:--" : x || "--:--"),
          rt = ($("ur").value || "").toUpperCase();
        const hero = (f) => {
          const x = f || {};
          return `<div class="du-hero full"><div class="du-fl"><b>${esc(x.no || "NO FLIGHT")}</b><i class="du-r">${esc((x.rt || "").toUpperCase())}</i><small>${f ? esc(x.ac || "") : "No flight"}</small></div><div class="du-t3"><div class="am"><small>CHECK-IN</small><b>${x.ci || "--:--"}</b></div><div><small>STA</small><b>${x.sta || "--:--"}</b></div><div><small>STD</small><b>${x.std || "--:--"}</b></div></div></div>`;
        };
        $("du").innerHTML =
          `<div class="du-h full"><b>${ic("airplane")} DUTY TIME</b><span class="du-d"><button data-dd="-1">${ic("chevron-back-outline")}</button>${dt}<button data-dd="1">${ic("chevron-forward-outline")}</button></span></div>
 <div class="du-n full">Duty time may change based on flight schedule</div>
 ${(FLs.length ? FLs : [null]).map(hero).join("")}
 <div><h3>${ic("grid-outline")} Department Duty Allocation</h3><div class="du-tiles">${DP.map(
   (x) =>
     `<div class="du-tile${x[2] ? " nb" : ""}"><b>${x[0]}</b><span style="color:${x[3]};border-color:${x[3]}88">${x[1]}</span>${[
       x[4],
       x[5],
     ]
       .filter(Boolean)
       .map((t) => `<small class="du-nt">${esc(t)}</small>`)
       .join("")}</div>`,
 ).join("")}</div></div>
 <div class="du-sec"><h3>${ic("shield-checkmark-outline")} SECURITY</h3>${sh.map((x) => `<div class="du-s${live && act == x[0] ? " on" : ""}"><span class="du-time" style="color:${x[3]};border-color:${x[3]}88">${x[2]}</span><em>${g[x[0]].join(", ") || (has ? "-NONE-" : "")}</em>${live && act == x[0] ? "<i>Active</i>" : ""}</div>`).join("")}</div>`;
        document.querySelectorAll("[data-dd]").forEach(
          (b) =>
            (b.onclick = () => {
              const x = new Date(d + "T00:00:00");
              x.setDate(x.getDate() + +b.dataset.dd);
              $("ud").value = fd(x);
              uPush();
              duty();
            }),
        );
        DD = { dt, nf, fl: FLs, DP, sh, g, has, live, act };
        if (!skip) {
          mt(d, base.slice(0, 8));
          xfr(d);
        }
      }
      function mt(d, base) {
        const mo = MO[d] || {};
        $("mt").innerHTML =
          `<table><tr><th>Department</th><th>Auto</th><th>Start</th><th>End</th><th>Note line 1</th><th>Note line 2</th></tr>${base.map((x) => `<tr><td>${x[0]}</td><td class="lic">${hm(x[1][0])} - ${hm(x[1][1])}</td><td><input type="time" data-m="${x[0]}" data-p="s" value="${(mo[x[0]] || {}).s || ""}" style="height:32px;font-size:12px"></td><td><input type="time" data-m="${x[0]}" data-p="e" value="${(mo[x[0]] || {}).e || ""}" style="height:32px;font-size:12px"></td><td><input data-m="${x[0]}" data-p="note" maxlength="40" placeholder="Custom text" value="${esc((mo[x[0]] || {}).note || "")}" style="height:32px;font-size:12px;min-width:140px"></td><td><input data-m="${x[0]}" data-p="note2" maxlength="40" placeholder="Custom text" value="${esc((mo[x[0]] || {}).note2 || "")}" style="height:32px;font-size:12px;min-width:140px"></td></tr>`).join("")}</table>`;
        $("mt").onchange = (e) => {
          const t = e.target.closest("[data-m]");
          if (!t) return;
          const m = MO[d] || (MO[d] = {}),
            o = m[t.dataset.m] || (m[t.dataset.m] = {});
          o[t.dataset.p] = t.value;
          if (t.value && (t.dataset.p == "s" || t.dataset.p == "e")) {
            const mm = tmin(t.value);
            if (t.dataset.p == "s") o.e = hm(mm + 480);
            else o.s = hm(mm - 480);
          }
          if (!o.s && !o.e && !o.note && !o.note2) delete m[t.dataset.m];
          if (!Object.keys(m).length) delete MO[d];
          persist("ta_mo", MO);
          duty(t.dataset.p == "s" || t.dataset.p == "e" ? 0 : 1);
        };
        $("mr").onclick = () =>
          ask(
            "Reset all manual duty times and notes for this date?",
            () => {
              delete MO[d];
              persist("ta_mo", MO);
              duty();
            },
            { title: "Reset manual times?", ok: "Reset" },
          );
      }
      let rop = "month",
        rref = fd(new Date()),
        roEditOn = localStorage.getItem("ta_roe") == "1";
      function rdays() {
        const o = [];
        let a, b;
        if (rop == "custom") {
          a = $("rfd").value || rref;
          b = $("rtd").value || a;
          if (b < a) b = a;
        } else [a, b] = rng(rop, rref);
        for (
          let x = new Date(a + "T00:00:00"), e = new Date(b + "T00:00:00");
          x <= e && o.length < 124;
          x.setDate(x.getDate() + 1)
        )
          o.push(fd(x));
        return o;
      }
      function ros() {
        const days = rdays(),
          dp = $("rdp").value,
          L = EMP.filter(
            (e) => e.status != "Inactive" && (!dp || e.dept == dp),
          ),
          mn = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ];
        $("rpl").textContent =
          days.length == 1 ? days[0] : days[0] + " → " + days[days.length - 1];
        const code = (e, d) => {
            const r = ROS[d.slice(0, 7)];
            return (r && r[e.name] && r[e.name][+d.slice(8) - 1]) || "";
          },
          th = (d) => {
            const x = new Date(d + "T00:00:00");
            return `<th title="${d}"><small>${WDN[x.getDay()]}</small><br>${+d.slice(8)}${+d.slice(8) == 1 || d == days[0] ? `<br><small>${mn[x.getMonth()]}</small>` : ""}</th>`;
          };
        const foot = [
          ["M", "Morning"],
          ["E", "Evening"],
          ["N", "Night"],
          ["O", "Off"],
        ]
          .map(
            ([c, l]) =>
              `<tr><td><b>${l}</b></td>${days.map((d) => `<td>${L.filter((e) => code(e, d) == c).length || ""}</td>`).join("")}</tr>`,
          )
          .join("");
        $("rt").innerHTML = L.length
          ? `<table class="rs${roEditOn ? "" : " ro-locked"}"><tr><th>${dp || "All"}</th>${days.map(th).join("")}</tr>${L.map(
              (e) =>
                `<tr><td>${esc(ref(e))}</td>${days
                  .map((d) => {
                    const c = code(e, d);
                    return `<td class="rc ${c}" data-s="${esc(e.name)}" data-d="${d}">${c}</td>`;
                  })
                  .join("")}</tr>`,
            ).join("")}${foot}</table>`
          : '<p class="lic">No employees in this department. Add them in the Employee menu.</p>';
      }
      $("rt").onclick = (e) => {
        if (!roEditOn) return;
        const t = e.target.closest("[data-s]");
        if (!t) return;
        const d = t.dataset.d,
          ym = d.slice(0, 7),
          n = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(),
          m = ROS[ym] || (ROS[ym] = {}),
          a = m[t.dataset.s] || (m[t.dataset.s] = Array(n).fill("")),
          k = ["", "M", "E", "N", "O", "AL"],
          i = +d.slice(8) - 1;
        a[i] = k[(k.indexOf(a[i] || "") + 1) % 6];
        persist("ta_ros", ROS);
        ros();
      };

      let DD = null;
      let XF = {};
      try {
        XF = JSON.parse(localStorage.getItem("ta_xf")) || {};
      } catch (e) {}
      function flights(d) {
        const L = [];
        if ($("uf").value || $("uc").value || $("us").value)
          L.push({
            no: $("uf").value,
            rt: $("ur").value,
            ac: $("uac").value,
            ci: $("uc").value,
            sta: $("ua").value,
            std: $("us").value,
          });
        (XF[d] || []).forEach((f) => L.push(f));
        if ($("usch").checked)
          flightsOn(d).forEach((f) => {
            if (!L.some((x) => x.no == f.no && x.ci == f.ci))
              L.push({
                no: f.no,
                rt: f.rt,
                ac: f.ac,
                ci: f.ci,
                sta: f.sta,
                std: f.std,
              });
          });
        const k = (f) => f.ci || "99:99";
        return L.sort((a, b) => (k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0));
      }
      function xfr(d) {
        const L = XF[d] || [];
        $("xf").innerHTML =
          L.map(
            (f, i) =>
              `<div class="g" style="padding:10px 0;border-bottom:1px solid var(--bd)"><div><label>Flight No:</label><input data-x="${i}" data-f="no" value="${esc(f.no || "")}"></div><div><label>Route</label><input data-x="${i}" data-f="rt" placeholder="HRF/MLE/HRF" value="${esc(f.rt || "")}"></div><div><label>Aircraft</label><select data-x="${i}" data-f="ac">${["ATR-72", "ATR-42", "DH-300", "DH-200"].map((a) => `<option ${a == f.ac ? "selected" : ""}>${a}</option>`).join("")}</select></div><div><label>Check-In</label><input type="time" data-x="${i}" data-f="ci" value="${f.ci || ""}"></div><div><label>STA</label><input type="time" data-x="${i}" data-f="sta" value="${f.sta || ""}"></div><div><label>STD</label><input type="time" data-x="${i}" data-f="std" value="${f.std || ""}"></div><div><label>&nbsp;</label><button class="del" data-xd="${i}" style="margin:0">${ic("trash-outline")} Remove</button></div></div>`,
          ).join("") || '<p class="lic">No additional flights.</p>';
      }
      $("xf").onchange = (e) => {
        const t = e.target,
          d = $("ud").value || fd(new Date());
        if (!t.dataset.f) return;
        const f = XF[d][+t.dataset.x];
        f[t.dataset.f] = t.value;
        if (t.dataset.f == "ci") {
          const m = tmin(t.value);
          if (m != null) {
            f.sta = hm(m + 90);
            f.std = hm(m + 120);
          }
        }
        persist("ta_xf", XF);
        duty(1);
        if (t.dataset.f == "ci") xfr(d);
      };
      $("xf").onclick = (e) => {
        const b = e.target.closest("[data-xd]");
        if (!b) return;
        const d = $("ud").value || fd(new Date());
        const xi = +b.dataset.xd;
        ask(
          "Remove this additional flight?",
          () => {
            XF[d].splice(xi, 1);
            if (!XF[d].length) delete XF[d];
            persist("ta_xf", XF);
            duty();
          },
          { title: "Remove flight?", ok: "Remove" },
        );
      };
      $("xa").onclick = () => {
        const d = $("ud").value || fd(new Date());
        (XF[d] = XF[d] || []).push({
          no: "",
          rt: "",
          ac: $("uac").value || "ATR-72",
          ci: "",
          sta: "",
          std: "",
        });
        persist("ta_xf", XF);
        xfr(d);
      };
      function jpgD(bw) {
        if (!DD) duty();
        const W = 1080,
          H = 2340,
          P = 44,
          TOP = 170,
          c = document.createElement("canvas"),
          x = c.getContext("2d"),
          U = (t) => String(t).toUpperCase();
        c.width = W;
        c.height = H;
        const box = (a, b, w, h, f, st, r = 22) => {
          rr(x, a, b, w, h, r);
          x.fillStyle = f;
          x.fill();
          if (st) {
            x.strokeStyle = st;
            x.lineWidth = 2;
            x.stroke();
          }
        };
        const T = (t, a, b, f, col, al = "left") => {
          x.font = f;
          x.fillStyle = col;
          x.textAlign = al;
          x.fillText(t, a, b);
        };
        const fit = (t, f, mw) => {
          let z = +f.match(/(\d+)px/)[1];
          while (z > 16) {
            x.font = f.replace(/\d+px/, z + "px");
            if (x.measureText(t).width <= mw) break;
            z -= 2;
          }
          return f.replace(/\d+px/, z + "px");
        };
        const mono = "Lexend,system-ui,sans-serif",
          B = bw == 1,
          PS = bw == 2,
          m3 = (a, b, c) => (B ? b : PS ? c : a),
          ac = m3("#F98513", "#000", "#DEC3B3"),
          bl = m3("#98ACD8", "#222", "#7a6c66"),
          nv = m3("#1a2060", "#fff", "#E7EBEE"),
          dk = m3("#0c0c33", "#ececec", "#F8F2EF"),
          T0 = m3("#F4F1EC", "#000", "#3d3532"),
          LN = m3("#223382", "#000", "#DEC3B3"),
          AT = m3("#111144", "#fff", "#3d3532"),
          GR = m3("#4ade80", "#000", "#3F8071"),
          NF = m3("rgba(249,133,19,.12)", "#fff", "#E5D6CE"),
          NS = m3("rgba(249,133,19,.4)", "#000", "#DEC3B3"),
          PL = m3("rgba(152,172,216,.22)", "#dcdcdc", "#DEC3B3"),
          NT = m3("#F98513", "#000", "#8a5a44"),
          CP = [
            "#B5623A",
            "#3E6E91",
            "#7B4E8C",
            "#3F8071",
            "#A8505F",
            "#6B6B3A",
            "#4F6D8A",
          ],
          BWC = [
            "#C26A00",
            "#1B8A4A",
            "#0B6FA8",
            "#C2185B",
            "#7B3FB0",
            "#C0392B",
            "#0F8B83",
          ],
          tc = (q) =>
            B
              ? BWC[CL.indexOf(q)] || "#000"
              : PS
                ? CP[CL.indexOf(q)] || "#3d3532"
                : q;
        const bg = x.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, m3("#0c0c33", "#fff", "#F8F2EF"));
        bg.addColorStop(1, m3("#111144", "#fff", "#E5D6CE"));
        x.fillStyle = bg;
        x.fillRect(0, 0, W, H);
        const FL = DD.fl.length ? DD.fl : [null],
          N = FL.length,
          cp = N > 1,
          hh = cp ? 200 : 300,
          hg = 14;
        const nr = Math.max(
            0,
            ...DD.DP.map((d) => [d[4], d[5]].filter(Boolean).length),
          ),
          th = nr ? 168 + nr * 32 + 20 : 188,
          pt = th + 16;
        const hs = [100, 64, N * hh + (N - 1) * hg, 3 * pt + th, 540],
          sum = hs.reduce((a, b) => a + b, 0),
          av = H - TOP - P,
          k = Math.min(1, av / (sum + 72)),
          gap = k < 1 ? 18 : (av - sum) / 4;
        let y = TOP;
        const ys = hs.map((h) => {
          const t = y;
          y += h + gap;
          return t;
        });
        x.save();
        x.translate(W / 2, TOP);
        x.scale(k, k);
        x.translate(-W / 2, -TOP);
        T("DUTY TIME", P, ys[0] + 66, "800 56px " + mono, T0);
        x.font = "700 42px sans-serif";
        const dw = x.measureText(U(DD.dt)).width + 56;
        box(W - P - dw, ys[0], dw, 88, dk, LN, 22);
        T(U(DD.dt), W - P - 28, ys[0] + 60, "700 42px sans-serif", T0, "right");
        box(P, ys[1], W - 2 * P, 64, NF, NS, 16);
        T(
          "DUTY TIME MAY CHANGE BASED ON FLIGHT SCHEDULE",
          W / 2,
          ys[1] + 42,
          "700 26px sans-serif",
          NT,
          "center",
        );
        FL.forEach((f, i) => {
          const hy = ys[2] + i * (hh + hg),
            no = U(f ? f.no || "NO FLIGHT" : "NO FLIGHT"),
            at = f ? U(f.ac || "") : "",
            rt = f ? U(f.rt || "") : "",
            fs = cp ? 48 : 56;
          box(P, hy, W - 2 * P, hh, nv, LN, 26);
          x.font = "800 " + fs + "px " + mono;
          const fw = x.measureText(no).width;
          T(no, P + 30, hy + (cp ? 64 : 82), "800 " + fs + "px " + mono, T0);
          let sl = W - P - 30;
          if (at) {
            x.font = "800 28px sans-serif";
            const sw = x.measureText(at).width + 56;
            sl = W - P - 30 - sw;
            box(sl, hy + (cp ? 18 : 34), sw, cp ? 56 : 60, PL, null, 28);
            T(
              at,
              sl + sw / 2,
              hy + (cp ? 57 : 76),
              "800 28px sans-serif",
              T0,
              "center",
            );
          }
          if (rt)
            T(
              rt,
              (P + 30 + fw + sl) / 2,
              hy + (cp ? 60 : 76),
              fit(
                rt,
                "700 " + (cp ? 32 : 36) + "px " + mono,
                sl - (P + 30 + fw) - 30,
              ),
              bl,
              "center",
            );
          const ly = hy + (cp ? 92 : 118);
          x.strokeStyle = LN;
          x.lineWidth = 2;
          x.beginPath();
          x.moveTo(P + 30, ly);
          x.lineTo(W - P - 30, ly);
          x.stroke();
          const cw = (W - 2 * P - 60 - 36) / 3,
            ch = cp ? 84 : 134,
            cy = hy + (cp ? 106 : 146);
          [
            ["CHECK-IN", (f && f.ci) || "--:--", 1],
            ["STA", (f && f.sta) || "--:--"],
            ["STD", (f && f.std) || "--:--"],
          ].forEach((q, j) => {
            const cx = P + 30 + j * (cw + 18);
            box(cx, cy, cw, ch, q[2] ? ac : dk, q[2] ? null : LN, 20);
            T(
              q[0],
              cx + cw / 2,
              cy + (cp ? 30 : 46),
              (cp ? "800 22px" : "800 26px") + " sans-serif",
              q[2] ? AT : bl,
              "center",
            );
            T(
              q[1],
              cx + cw / 2,
              cy + (cp ? 70 : 110),
              "800 " + (cp ? 44 : 58) + "px " + mono,
              q[2] ? AT : T0,
              "center",
            );
          });
        });
        const dy = ys[3],
          tw = (W - 2 * P - 18) / 2;
        DD.DP.forEach((d, i) => {
          const tx = P + (i % 2) * (tw + 18),
            ty = dy + Math.floor(i / 2) * pt;
          box(tx, ty, tw, th, nv, LN, 24);
          const nf = fit(U(d[0]), "800 36px sans-serif", tw - 30);
          T(U(d[0]), tx + tw / 2, ty + 68, nf, T0, "center");
          box(tx + (tw - 400) / 2, ty + 98, 400, 74, dk, null, 14);
          T(
            d[1],
            tx + tw / 2,
            ty + 152,
            "800 46px " + mono,
            tc(d[3]),
            "center",
          );
          [d[4], d[5]].filter(Boolean).forEach((t, q) => {
            const nt = U(t);
            T(
              nt,
              tx + tw / 2,
              ty + 168 + (q + 1) * 32,
              fit(nt, "700 26px sans-serif", tw - 36),
              T0,
              "center",
            );
          });
        });
        const sy = ys[4];
        box(P, sy, W - 2 * P, 540, nv, LN, 26);
        T("SECURITY", P + 30, sy + 60, "800 36px sans-serif", T0);
        DD.sh.forEach((h, i) => {
          const ry = sy + 92 + i * 150,
            on = DD.live && DD.act == h[0],
            rw = W - 2 * P - 60;
          box(P + 30, ry, rw, 134, dk, LN, 20);
          T(h[2], P + 56, ry + 62, "800 46px " + mono, tc(h[3]));
          const nm = U(DD.g[h[0]].join(", ") || (DD.has ? "-NONE-" : ""));
          if (nm)
            T(
              nm,
              P + 56,
              ry + 114,
              fit(nm, "700 42px sans-serif", rw - 52),
              T0,
            );
        });
        x.restore();
        return c;
      }
      const exD = async (bw) => {
        try {
          await document.fonts.load("800 56px Lexend");
          await document.fonts.load("700 30px Lexend");
        } catch (e) {}
        duty();
        window.FN = "duty-time-" + $("ud").value + ["", "-bw", "-pastel"][bw];
        cv = jpgD(bw);
        $("img").src = cv.toDataURL("image/jpeg", 0.92);
        $("modal").style.display = "block";
      };
      $("ujpg").onclick = () => exD(0);
      $("ujpgbw").onclick = () => exD(1);
      $("ujpgps").onclick = () => exD(2);

      let HOL = {};
      try {
        HOL = JSON.parse(localStorage.getItem("ta_hol")) || {};
      } catch (e) {}
      function hol() {
        const ks = Object.keys(HOL).sort();
        $("hl").innerHTML =
          ks
            .map(
              (k) =>
                `<div class="t"><b>${esc(HOL[k])}<br><small class="lic">${new Date(k + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</small></b><span><button class="del" data-hd="${k}">${ic("trash-outline")} Delete</button></span></div>`,
            )
            .join("") || '<p class="lic">No holidays added.</p>';
      }
      $("ha").onclick = () => {
        if (!$("hd").value) return;
        HOL[$("hd").value] = $("hn").value.trim() || "Public Holiday";
        $("hn").value = "";
        persist("ta_hol", HOL);
        hol();
      };
      $("hl").onclick = (e) => {
        const b = e.target.closest("[data-hd]");
        if (!b) return;
        const hk = b.dataset.hd;
        ask(
          "Delete the holiday on " + hk + " (" + (HOL[hk] || "") + ")?",
          () => {
            delete HOL[hk];
            persist("ta_hol", HOL);
            hol();
          },
        );
      };

      function ltot0() {
        const f = $("lf").value,
          t = $("lt").value;
        if (!f || !t) {
          $("ld").textContent = "";
          return;
        }
        if (t < f) {
          $("ld").textContent = "End date is before the start date";
          return;
        }
        let n = 0,
          ex = 0;
        const ty = $("lty").value;
        for (
          let d = new Date(f + "T00:00:00"), e = new Date(t + "T00:00:00");
          d <= e;
          d.setDate(d.getDate() + 1)
        ) {
          if (ty == "Annual Leave" && (d.getDay() == 5 || HOL[fd(d)])) {
            ex++;
            continue;
          }
          n++;
        }
        $("ld").innerHTML =
          `<b>Total: ${n} day${n == 1 ? "" : "s"}</b>` +
          (ex
            ? ` <span class="lic">(${ex} Friday/public holiday day${ex == 1 ? "" : "s"} not counted)</span>`
            : "");
      }
      ["lf", "lt", "lty"].forEach((i) => ($(i).onchange = ltot));
      function cdays(f, t, ty) {
        let n = 0;
        for (
          let d = new Date(f + "T00:00:00"), e = new Date(t + "T00:00:00");
          d <= e;
          d.setDate(d.getDate() + 1)
        ) {
          if (ty == "Annual Leave" && (d.getDay() == 5 || HOL[fd(d)])) continue;
          n++;
        }
        return n;
      }

      function rk(role, pool, excl) {
        const li = {},
          cn = {},
          g = (l) => (role == "to1" ? l.to && l.to[0] : l[role]);
        H.log
          .filter((l) => l.id != excl && g(l))
          .sort((a, b) =>
            a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id,
          )
          .forEach((l, i) => {
            const n = g(l);
            li[n] = i;
            cn[n] = (cn[n] || 0) + 1;
          });
        return pool
          .slice()
          .sort(
            (p, q) =>
              (li[p] ?? -1) - (li[q] ?? -1) ||
              (cn[p] || 0) - (cn[q] || 0) ||
              OFFS.indexOf(p) - OFFS.indexOf(q),
          );
      }
      function offAssign(excl) {
        let pool = OFFS.filter((n) => !lr(n));
        const off = rk("off", pool, excl)[0] || "";
        pool = pool.filter((n) => n != off);
        const ado = rk("ado", pool, excl)[0] || "";
        pool = pool.filter((n) => n != ado);
        return { off, ado, to: rk("to1", pool, excl) };
      }
      function fixTO() {
        const pool = OFFS.filter((n) => !lr(n) && n != res.off && n != res.ado),
          keep = res.to && res.to[0];
        res.to = rk("to1", pool, res.sid || 0);
        if (keep && pool.includes(keep))
          res.to = [keep, ...res.to.filter((n) => n != keep)];
      }
      function setO(role, v) {
        const other = role == "off" ? "ado" : "off";
        if (v && res[other] == v) res[other] = res[role];
        res[role] = v;
        fixTO();
        render();
        saveRoster();
      }
      function offCard() {
        const oc = (id, l, v) =>
          `<div class="t"><b>${l}</b><span><select id="${id}">${["", ...OFFS].map((n) => `<option value="${n}" ${n == v ? "selected" : ""}>${n || "—"}</option>`).join("")}</select></span></div>`;
        return `<div class="card">${oc("offs", "Officer", res.off)}${oc("adoS", "Asst Duty Officer (ADO)", res.ado)}<div class="t"><b>Terminal Officer (TO)</b><span>${res.to && res.to.length ? res.to.map((n, i) => `<em style="font-style:normal;${i ? "" : "color:#E04B33;font-weight:700"}">${n}${i < res.to.length - 1 ? "," : ""}</em>`).join(" ") : "-NONE-"}</span></div></div>`;
      }

      const DEPTS = [
        "Ground Staff",
        "Officers",
        "Security",
        "ARFF / EMT",
        "OPS",
        "Safety",
        "Airfield",
        "Hands",
        "Cleaning & Gardening",
        "Airport Office",
        "Maintenance",
      ];
      const SNI = {
          "Ahmed Shaan": "SN-0392",
          "Ahmed Rasheed": "SN-0393",
          "Ameen Faisal": "SN-0389",
          "Ismail Ahmed": "SN-0597",
          "Ahmed Hassan": "SN-0394",
          "Abdulla Yoosuf": "SN-0684",
          "Ahmed Shain Zubairu": "SN-0686",
          "Ahmed Akram": "SN-0947",
          "Ibrahim khaleel": "SN-0948",
        },
        SN0 = Object.assign({}, SN);
      const ALLR = [],
        ref = (e) => e.short || e.name,
        jn = (e) => e.join || JD[ref(e)] || "";
      const DEF = {
        photo: "",
        id: "",
        name: "",
        short: "",
        dob: "",
        dept: "Other",
        desg: "",
        join: "",
        phone: "",
        email: "",
        emerg: "",
        nic: "",
        gender: "",
        marital: "",
        salary: "",
        permAddr: "",
        presAddr: "",
        status: "Active",
        licence: "No",
      };
      const mig = (e) => {
        const o = { ...DEF, ...e };
        o.dept =
          e.dept || (e.group == "Officer" ? "Officers" : e.group || "Other");
        o.short = e.short || SN0[e.name] || e.name;
        return o;
      };
      let EMP = null,
        ATT = {};
      try {
        EMP = JSON.parse(localStorage.getItem("ta_emp"));
      } catch (e) {}
      try {
        ATT = JSON.parse(localStorage.getItem("ta_att")) || {};
      } catch (e) {}
      if (EMP) EMP = EMP.map(mig);
      else {
        const mk = (key, id, name, short, dept, lic) => ({
          ...DEF,
          key,
          id,
          name,
          short,
          dept,
          join: JD[short] || "",
          licence: lic ? "Yes" : "No",
        });
        EMP = [
          ...STAFF.map((n) => mk(n, "", n, n, "Ground Staff", LIC.includes(n))),
          ...OFFS.map((n) => mk(n, "", n, n, "Officers")),
          ...SEC.map((n) => mk(SNI[n], SNI[n], n, SN0[n] || n, "Security")),
        ];
      }
      function syncLists() {
        const act = EMP.filter((e) => e.status != "Inactive"),
          gs = act.filter((e) => e.dept == "Ground Staff");
        STAFF.length = 0;
        STAFF.push(...gs.map(ref));
        OFFS.length = 0;
        OFFS.push(...act.filter((e) => e.dept == "Officers").map(ref));
        LIC.length = 0;
        LIC.push(...gs.filter((e) => e.licence == "Yes").map(ref));
        const sc = act.filter((e) => e.dept == "Security");
        SEC.length = 0;
        SEC.push(...sc.map((e) => e.name));
        Object.keys(SN).forEach((k) => delete SN[k]);
        sc.forEach((e) => (SN[e.name] = ref(e)));
        ALLN.length = 0;
        ALLN.push(...STAFF, ...OFFS);
        ALLR.length = 0;
        ALLR.push(...act.map(ref));
      }
      function fsOpts() {
        const v = $("fs").value || "all";
        $("fs").innerHTML =
          `<option value="all">All staff</option><optgroup label="Staff">${STAFF.map((n) => `<option>${esc(n)}</option>`).join("")}</optgroup><optgroup label="Officers">${OFFS.map((n) => `<option>${esc(n)}</option>`).join("")}</optgroup>`;
        $("fs").value = v;
      }
      function lsOpts() {
        const v = $("ls").value;
        $("ls").innerHTML = DEPTS.map((d) => {
          const L = EMP.filter((e) => e.status != "Inactive" && e.dept == d);
          return L.length
            ? `<optgroup label="${d}">${L.map((e) => `<option>${esc(ref(e))}</option>`).join("")}</optgroup>`
            : "";
        }).join("");
        if (v) $("ls").value = v;
      }
      function dpOpts() {
        const o = DEPTS.map((d) => `<option>${d}</option>`).join(""),
          a = '<option value="">All departments</option>' + o,
          rv = $("rdp").value || "Security",
          pv = $("lpd").value || "Ground Staff";
        $("rdp").innerHTML = a;
        $("rdp").value = rv;
        $("lpd").innerHTML = a;
        $("lpd").value = pv;
        $("edp").innerHTML = o;
        $("efg").innerHTML = a;
        const t = $("tg").value;
        $("tg").innerHTML = a;
        $("tg").value = t;
      }
      function syncAll() {
        syncLists();
        drawStaff();
        fsOpts();
        lsOpts();
        dpOpts();
      }
      let eK = null,
        ePh = "";
      const FM = [
        ["ei", "id"],
        ["en", "name"],
        ["esn", "short"],
        ["edob", "dob"],
        ["ed", "desg"],
        ["ej", "join"],
        ["ep", "phone"],
        ["eem", "email"],
        ["eec", "emerg"],
        ["enic", "nic"],
        ["esal", "salary"],
        ["epa", "permAddr"],
        ["epr", "presAddr"],
      ];
      const ST = [
        ["", "—"],
        ["P", "Present"],
        ["A", "Absent"],
        ["L", "Leave"],
        ["O", "Off"],
        ["PH", "Public holiday"],
      ];
      function ePv() {
        $("eph").innerHTML = ePh
          ? `<img src="${ePh}" alt="">`
          : "Click to upload<br>photo";
      }
      function eOpen(x) {
        eK = x ? x.key : null;
        $("eh").textContent = x ? "Edit employee" : "Add employee";
        ePh = x ? x.photo || "" : "";
        $("eerr").textContent = "";
        FM.forEach(
          ([i, p]) =>
            ($(i).value = x ? (p == "join" ? jn(x) : x[p] || "") : ""),
        );
        $("edp").value = x ? x.dept : "Ground Staff";
        $("eg").value = x ? x.gender || "" : "";
        $("em").value = x ? x.marital || "" : "";
        $("es").value = x ? x.status : "Active";
        $("elc").value = x ? x.licence || "No" : "No";
        ePv();
        $("emod").style.display = "block";
      }
      $("eadd").onclick = () => eOpen(null);
      $("ecn").onclick = () => ($("emod").style.display = "none");
      $("epf").onchange = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          const im = new Image();
          im.onload = () => {
            const c = document.createElement("canvas"),
              k = Math.min(1, 320 / Math.max(im.width, im.height));
            c.width = Math.round(im.width * k);
            c.height = Math.round(im.height * k);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            ePh = c.toDataURL("image/jpeg", 0.8);
            ePv();
          };
          im.src = r.result;
        };
        r.readAsDataURL(f);
        e.target.value = "";
      };
      $("esv").onclick = () => {
        const n = $("en").value.trim(),
          sn = $("ei").value.trim();
        if (!sn || !n) {
          $("eerr").textContent = "SN number and full name are required.";
          return;
        }
        const o = {
          ...(EMP.find((e) => e.key == eK) || DEF),
          key: eK || "e" + Date.now(),
          photo: ePh,
          dept: $("edp").value,
          gender: $("eg").value,
          marital: $("em").value,
          status: $("es").value,
          licence: $("elc").value,
        };
        FM.forEach(([i, p]) => (o[p] = $(i).value.trim()));
        if (!o.short) o.short = o.name;
        const k = EMP.findIndex((e) => e.key == o.key);
        if (k >= 0) EMP[k] = o;
        else EMP.push(o);
        if (o.join) {
          JD[ref(o)] = o.join;
          persist("ta_jd", JD);
        }
        persist("ta_emp", EMP);
        $("emod").style.display = "none";
        syncAll();
        emp();
      };
      function emp() {
        const q = ($("eq").value || "").toLowerCase(),
          g = $("efg").value,
          L = EMP.filter(
            (e) =>
              (!g || e.dept == g) &&
              (!q || (e.name + e.short + e.id).toLowerCase().includes(q)),
          );
        $("ecnt").textContent =
          EMP.filter((e) => e.status != "Inactive").length + " active";
        const svc = (j) => {
          if (!j) return "—";
          const a = new Date(j + "T00:00:00"),
            b = new Date(),
            m =
              (b.getFullYear() - a.getFullYear()) * 12 +
              b.getMonth() -
              a.getMonth() -
              (b.getDate() < a.getDate() ? 1 : 0);
          return m < 0 ? "—" : Math.floor(m / 12) + "y " + (m % 12) + "m";
        };
        $("el").innerHTML =
          `<table><tr><th></th><th>SN</th><th>Full name</th><th>Short name</th><th>Department</th><th>Designation</th><th>Join date</th><th>Service</th><th>Mobile</th><th>Status</th><th></th></tr>` +
          L.map(
            (e) =>
              `<tr><td>${e.photo ? `<img class="av" src="${e.photo}" alt="">` : `<span class="av" style="display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${esc((e.name || "?")[0])}</span>`}</td><td>${esc(e.id || "—")}</td><td style="text-align:left">${esc(e.name)}</td><td>${esc(ref(e))}</td><td>${esc(e.dept)}</td><td>${esc(e.desg || "—")}</td><td>${jn(e) || "—"}</td><td>${svc(jn(e))}</td><td>${esc(e.phone || "—")}</td><td>${e.status}</td><td style="white-space:nowrap"><button class="del" data-pe="${esc(e.key)}">${ic("create-outline")} Edit</button> <button class="del" data-pd="${esc(e.key)}" style="color:#E04B33">${ic("trash-outline")}</button></td></tr>`,
          ).join("") +
          "</table>";
      }
      ["eq", "efg"].forEach((i) => ($(i).oninput = $(i).onchange = emp));
      $("el").onclick = (e) => {
        const b = e.target.closest("[data-pe],[data-pd]");
        if (!b) return;
        if (b.dataset.pd) {
          const nm =
            (EMP.find((x) => x.key == b.dataset.pd) || {}).name ||
            "this employee";
          ask("Delete " + nm + "? This cannot be undone.", () => {
            EMP = EMP.filter((x) => x.key != b.dataset.pd);
            persist("ta_emp", EMP);
            syncAll();
            emp();
          });
          return;
        }
        const x = EMP.find((v) => v.key == b.dataset.pe);
        if (x) eOpen(x);
      };
      let tv = "d";
      const hrs = (r) => {
        const a = tmin(r.i),
          b = tmin(r.o);
        return a == null || b == null ? null : ((b - a + 1440) % 1440) / 60;
      };
      function dflt(e, d) {
        const lv = LV.find((l) => l.n == ref(e) && l.f <= d && d <= l.t);
        if (lv)
          return lv.type == "Off Day"
            ? "O"
            : lv.type == "Duty Travel"
              ? "P"
              : "L";
        {
          const r = ROS[d.slice(0, 7)],
            c = r && r[e.name] && r[e.name][+d.slice(8) - 1];
          if (c == "O") return "O";
          if (c == "AL") return "L";
        }
        return "";
      }
      const curL = () => {
        const g = $("tg").value,
          q = $("tq").value.toLowerCase();
        return EMP.filter(
          (e) =>
            e.status != "Inactive" &&
            (!g || e.dept == g) &&
            (!q || (e.name + e.short + e.id).toLowerCase().includes(q)),
        );
      };
      const TSV = ["da", "cal", "sh", "ro", "ts", "ot", "co", "rp"];
      let tsv = "da";
      const mdays = (mo) =>
          Array.from(
            { length: new Date(+mo.slice(0, 4), +mo.slice(5), 0).getDate() },
            (_, i) => mo + "-" + pad(i + 1),
          ),
        sv = (e, d) => ((ATT[d] || {})[e.key] || {}).s || dflt(e, d);
      function tsw(x) {
        tsv = x;
        document
          .querySelectorAll("#tsub button")
          .forEach((b) => b.classList.toggle("on", b.dataset.sv == x));
        TSV.forEach((k) => ($("sv-" + k).style.display = k == x ? "" : "none"));
        $("tfilter").style.display = ["da", "cal", "ts", "ot", "rp"].includes(x)
          ? ""
          : "none";
        $("ttabs").style.display = x == "da" ? "" : "none";
        att();
      }
      function att() {
        if (!$("td").value) $("td").value = fd(new Date());
        if (!$("tm").value) $("tm").value = fd(new Date()).slice(0, 7);
        const dd = tsv == "da" && tv == "d";
        $("tdw").style.display = dd ? "" : "none";
        $("tmw").style.display = dd ? "none" : "";
        $("tbt").style.display = dd ? "" : "none";
        const L = curL(),
          mo = $("tm").value;
        ({
          da: () => (dd ? attD($("td").value, L) : attM(mo, L)),
          cal: () => calA(mo, L),
          sh: shf,
          ro: ro,
          ts: () => tsA(mo, L),
          ot: () => otA(mo, L),
          co: cor,
          rp: () => rpA(mo, L),
        })[tsv]();
      }
      function attD(d, L) {
        $("tt").textContent =
          "Attendance · " +
          new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          });
        $("tb").innerHTML =
          `<table><tr><th>Employee</th><th>Status</th><th>In</th><th>Out</th><th>Hours</th><th>OT</th><th>Note</th></tr>` +
          L.map((e) => {
            const r = (ATT[d] || {})[e.key] || {},
              df = dflt(e, d),
              v = r.s || df,
              h = hrs(r),
              k = esc(e.key);
            return `<tr><td style="text-align:left">${esc(e.name)}<br><small class="lic">${esc(e.dept)}${e.desg ? " · " + esc(e.desg) : ""}</small></td><td><select data-k="${k}" data-f="s" class="at-${v || "x"}" style="height:32px;font-size:12px;width:auto">${ST.map((x) => `<option value="${x[0]}" ${x[0] == v ? "selected" : ""}>${x[1]}${!r.s && x[0] == df && df ? " (auto)" : ""}</option>`).join("")}</select></td><td><input type="time" data-k="${k}" data-f="i" value="${r.i || ""}" style="height:32px;font-size:12px"></td><td><input type="time" data-k="${k}" data-f="o" value="${r.o || ""}" style="height:32px;font-size:12px"></td><td>${h == null ? "—" : h.toFixed(1)}${r.m ? '<span title="From attendance machine" style="color:#2f9e5b"> ●</span>' : ""}</td><td>${h != null && h > 8 ? (h - 8).toFixed(1) : "—"}</td><td><input data-k="${k}" data-f="n" value="${esc(r.n || "")}" style="height:32px;font-size:12px;min-width:110px"></td></tr>`;
          }).join("") +
          "</table>";
      }
      function attM(mo, L) {
        const n = new Date(+mo.slice(0, 4), +mo.slice(5), 0).getDate();
        $("tt").textContent = "Monthly attendance · " + mo;
        $("tb").innerHTML =
          `<table class="rs"><tr><th>Employee</th>${Array.from({ length: n }, (_, i) => `<th>${i + 1}</th>`).join("")}<th>P</th><th>A</th><th>L</th><th>O</th><th>OT h</th></tr>` +
          L.map((e) => {
            const c = { P: 0, A: 0, L: 0, O: 0 };
            let ot = 0;
            const cells = Array.from({ length: n }, (_, i) => {
              const d = mo + "-" + pad(i + 1),
                r = (ATT[d] || {})[e.key] || {},
                v = r.s || dflt(e, d),
                h = hrs(r);
              if (c[v] != null) c[v]++;
              if (h > 8) ot += h - 8;
              return `<td class="ac at-${v || "x"}" data-k="${esc(e.key)}" data-d="${d}">${v}</td>`;
            }).join("");
            return `<tr><td>${esc(e.name)}</td>${cells}<td>${c.P}</td><td>${c.A}</td><td>${c.L}</td><td>${c.O}</td><td>${ot.toFixed(1)}</td></tr>`;
          }).join("") +
          "</table>";
      }
      const aSet = (d, k, f) => {
        const day = ATT[d] || (ATT[d] = {}),
          r = day[k] || (day[k] = {});
        f(r);
        if (!r.s && !r.i && !r.o && !r.n) delete day[k];
        if (!Object.keys(day).length) delete ATT[d];
      };
      $("tb").onchange = (e) => {
        const t = e.target,
          k = t.dataset.k;
        if (!k || !t.dataset.f) return;
        const d = $("td").value;
        aSet(d, k, (r) => {
          r[t.dataset.f] = t.value;
          const f = t.dataset.f;
          if (f == "i" || f == "o") delete r.m;
          if (f == "i" && t.value && !r.o) r.o = hm(tmin(t.value) + 480);
          else if (f == "o" && t.value && !r.i) r.i = hm(tmin(t.value) - 480);
          if ((f == "i" || f == "o") && !r.s) r.s = "P";
        });
        persist("ta_att", ATT);
        att();
      };
      $("tb").onclick = (e) => {
        const t = e.target.closest("[data-d]");
        if (!t) return;
        const e0 = EMP.find((x) => x.key == t.dataset.k),
          k = ["", "P", "A", "L", "O", "PH"],
          d = t.dataset.d,
          cur = ((ATT[d] || {})[t.dataset.k] || {}).s || dflt(e0, d);
        aSet(d, t.dataset.k, (r) => {
          r.s = k[(k.indexOf(cur) + 1) % 6];
        });
        persist("ta_att", ATT);
        att();
      };
      $("tpa").onclick = () => {
        const d = $("td").value;
        curL().forEach((e) => {
          if (!((ATT[d] || {})[e.key] || {}).s && !dflt(e, d))
            aSet(d, e.key, (r) => {
              r.s = "P";
            });
        });
        persist("ta_att", ATT);
        att();
      };
      $("tsh").onclick = () => {
        const d = $("td").value,
          SH = {
            M: [SHF.M.s, SHF.M.e],
            E: [SHF.E.s, SHF.E.e],
            N: [SHF.N.s, SHF.N.e],
          };
        curL()
          .filter((e) => e.dept == "Security")
          .forEach((e) => {
            const r0 = ROS[d.slice(0, 7)],
              c = r0 && r0[e.name] && r0[e.name][+d.slice(8) - 1];
            if (SH[c])
              aSet(d, e.key, (r) => {
                r.i = SH[c][0];
                r.o = SH[c][1];
                r.s = r.s || "P";
              });
          });
        persist("ta_att", ATT);
        att();
      };
      $("ttabs").onclick = (e) => {
        const b = e.target.closest("[data-v]");
        if (!b) return;
        tv = b.dataset.v;
        [...$("ttabs").children].forEach((x) =>
          x.classList.toggle("on", x == b),
        );
        att();
      };
      ["td", "tm", "tg", "tq"].forEach(
        (i) => ($(i).oninput = $(i).onchange = att),
      );
      syncAll();
      let IM = null;
      function csvParse(t) {
        const L = t
            .split(/\r?\n/)
            .filter((x) => x.trim())
            .slice(0, 5)
            .join("\n"),
          cnt = (ch) =>
            (L.match(new RegExp(ch == "\t" ? "\t" : "\\" + ch, "g")) || [])
              .length,
          d = [",", ";", "\t"].sort((a, b) => cnt(b) - cnt(a))[0],
          rows = [];
        let r = [],
          c = "",
          q = false;
        for (let i = 0; i < t.length; i++) {
          const ch = t[i];
          if (q) {
            if (ch == '"') {
              if (t[i + 1] == '"') {
                c += '"';
                i++;
              } else q = false;
            } else c += ch;
          } else if (ch == '"') q = true;
          else if (ch == d) {
            r.push(c);
            c = "";
          } else if (ch == "\n" || ch == "\r") {
            if (ch == "\r" && t[i + 1] == "\n") i++;
            r.push(c);
            rows.push(r);
            r = [];
            c = "";
          } else c += ch;
        }
        if (c || r.length) {
          r.push(c);
          rows.push(r);
        }
        return rows.filter((r) => r.some((x) => String(x).trim()));
      }
      const MON = {
        jan: 1,
        feb: 2,
        mar: 3,
        apr: 4,
        may: 5,
        jun: 6,
        jul: 7,
        aug: 8,
        sep: 9,
        oct: 10,
        nov: 11,
        dec: 12,
      };
      function pDate(v) {
        v = String(v).trim();
        let m;
        if ((m = v.match(/(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/)))
          return m[1] + "-" + pad(+m[2]) + "-" + pad(+m[3]);
        if ((m = v.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/)))
          return m[3] + "-" + pad(+m[2]) + "-" + pad(+m[1]);
        if (
          (m = v.match(/(\d{1,2})[-\/ ]([A-Za-z]{3})[a-z]*[-\/ ,]*(\d{4})/))
        ) {
          const mo = MON[m[2].toLowerCase()];
          if (mo) return m[3] + "-" + pad(mo) + "-" + pad(+m[1]);
        }
        return null;
      }
      function pTime(v) {
        const m = String(v).match(
          /(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp][Mm])?/,
        );
        if (!m) return null;
        let h = +m[1];
        if (m[3]) {
          const pm = /p/i.test(m[3]);
          if (pm && h < 12) h += 12;
          if (!pm && h == 12) h = 0;
        }
        return h * 60 + +m[2];
      }
      $("tim").onclick = () => {
        $("imod").style.display = "block";
      };
      $("icn").onclick = () => ($("imod").style.display = "none");
      $("ifl").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        let rows;
        try {
          if (/\.xlsx?$/i.test(f.name)) {
            if (!window.XLSX) {
              $("imap").style.display = "block";
              $("isum").textContent =
                "The Excel reader could not load. Save the report as CSV and try again.";
              return;
            }
            const wb = XLSX.read(await f.arrayBuffer(), {
                type: "array",
                cellDates: true,
              }),
              ws = wb.Sheets[wb.SheetNames[0]];
            rows = XLSX.utils.sheet_to_json(ws, {
              header: 1,
              raw: false,
              dateNF: "yyyy-mm-dd hh:mm:ss",
              defval: "",
            });
          } else rows = csvParse(await f.text());
        } catch (x) {
          $("imap").style.display = "block";
          $("isum").textContent = "Could not read that file.";
          return;
        }
        let hi = rows.findIndex(
          (r, i) =>
            i < 20 &&
            r.filter((c) => String(c).trim()).length >= 3 &&
            r.some((c) => /id|user|date|time|punch/i.test(c)),
        );
        if (hi < 0) hi = 0;
        const hd = (rows[hi] || []).map((c) => String(c).trim());
        IM = { rows: rows.slice(hi + 1), hd };
        const opt = hd
          .map(
            (h, i) =>
              `<option value="${i}">${esc(h || "Column " + (i + 1))}</option>`,
          )
          .join("");
        ["ic1", "ic2", "ic3"].forEach((i) => ($(i).innerHTML = opt));
        const f1 = (re) => {
            const i = hd.findIndex((h) => re.test(h));
            return i < 0 ? 0 : i;
          },
          dt = hd.findIndex((h) => /date.?time|timestamp/i.test(h));
        $("ic1").value = f1(
          /user\s*id|userid|emp(loyee)?\s*(id|code|no)|\bid\b|card|code/i,
        );
        $("ic2").value = dt >= 0 ? dt : f1(/date/i);
        $("ic3").value = dt >= 0 ? dt : f1(/time|punch/i);
        $("imap").style.display = "block";
        isum();
      };
      ["ic1", "ic2", "ic3"].forEach(
        (i) => ($(i).onchange = () => IM && isum()),
      );
      function icalc() {
        const a = +$("ic1").value,
          b = +$("ic2").value,
          c = +$("ic3").value,
          num = EMP.map((e) => ({
            e,
            n: parseInt(String(e.id).replace(/\D/g, ""), 10),
          })),
          mp = {},
          un = new Set();
        let used = 0,
          bad = 0;
        IM.rows.forEach((r) => {
          const idn = parseInt(String(r[a]).replace(/\D/g, ""), 10),
            d = pDate(r[b]),
            t = pTime(r[c]);
          if (isNaN(idn) || !d || t == null) {
            bad++;
            return;
          }
          const m = num.find((x) => x.n === idn);
          if (!m) {
            un.add("SN-" + String(idn).padStart(4, "0"));
            return;
          }
          const k = m.e.key + "|" + d;
          (mp[k] = mp[k] || []).push(t);
          used++;
        });
        return { mp, un: [...un], used, bad };
      }
      function isum() {
        const x = icalc();
        IM.res = x;
        const days = new Set(Object.keys(x.mp).map((k) => k.split("|")[1]));
        $("isum").innerHTML =
          `<b>${x.used}</b> punches matched · <b>${Object.keys(x.mp).length}</b> employee-days · <b>${days.size}</b> date${days.size == 1 ? "" : "s"}` +
          (x.bad ? ` · ${x.bad} rows skipped (unreadable)` : "") +
          (x.un.length
            ? `<br><span style="color:#E04B33">No employee found for: ${x.un.slice(0, 30).join(", ")}${x.un.length > 30 ? "…" : ""}. Check those SN numbers in the Employee menu.</span>`
            : "");
      }
      $("iap").onclick = () => {
        const x = IM && IM.res;
        if (!x) return;
        Object.entries(x.mp).forEach(([k, ts]) => {
          const [key, d] = k.split("|"),
            lo = Math.min(...ts),
            hi = Math.max(...ts);
          aSet(d, key, (r) => {
            r.i = hm(lo);
            if (hi - lo >= 10) r.o = hm(hi);
            else if (r.m) delete r.o;
            r.s = r.s || "P";
            r.m = 1;
          });
        });
        persist("ta_att", ATT);
        $("imod").style.display = "none";
        att();
      };
      let SCH = [];
      try {
        SCH = JSON.parse(localStorage.getItem("ta_sch")) || [];
      } catch (e) {}
      {
        const seen = new Set();
        SCH.forEach((f) => {
          while (seen.has(f.id)) f.id = +f.id + 1;
          seen.add(f.id);
        });
      }
      const WDN = {
        1: "Mon",
        2: "Tue",
        3: "Wed",
        4: "Thu",
        5: "Fri",
        6: "Sat",
        0: "Sun",
      };
      let sK = null;
      function flightsOn(d) {
        const wd = new Date(d + "T00:00:00").getDay();
        return SCH.filter((f) =>
          f.date
            ? f.date == d
            : (!f.from || d >= f.from) &&
              (!f.to || d <= f.to) &&
              (f.days || []).includes(wd),
        ).sort((a, b) => ((a.ci || "99:99") < (b.ci || "99:99") ? -1 : 1));
      }
      function schOpts() {
        const d = $("date").value,
          L = flightsOn(d),
          v = $("schsel").value;
        $("schsel").innerHTML =
          '<option value="">— enter manually —</option>' +
          L.map(
            (f) =>
              `<option value="${f.id}">${esc(f.no)} · ${esc(f.rt || "")} · ${f.ci || "--:--"}</option>`,
          ).join("");
        if (L.some((f) => f.id == v)) $("schsel").value = v;
      }
      $("schsel").onchange = () => {
        const f = SCH.find((x) => x.id == $("schsel").value);
        if (!f) return;
        $("fno").value = f.no;
        $("ac").value = f.ac;
        $("ci").value = f.ci || "";
        $("ar").value = f.sta || "";
        $("dp").value = f.std || "";
        $("ur").value = f.rt || "";
      };
      let fp = "month",
        fref = fd(new Date());
      function sOpen(f) {
        sK = f ? f.id : null;
        $("sh").textContent = f ? "Edit flight" : "Add flight";
        $("sfErr").textContent = "";
        $("sfNo").value = f ? f.no : "";
        $("sfRt").value = f ? f.rt || "" : "";
        $("sfAc").value = f ? f.ac : "ATR-72";
        $("sfDate").value = f ? f.date || "" : fref;
        $("sfCi").value = f ? f.ci || "" : "";
        $("sfSta").value = f ? f.sta || "" : "";
        $("sfStd").value = f ? f.std || "" : "";
        $("smod").style.display = "block";
      }
      $("fadd").onclick = () => sOpen(null);
      $("scn").onclick = () => ($("smod").style.display = "none");
      $("sfCi").onchange = () => {
        const m = tmin($("sfCi").value);
        if (m != null) {
          $("sfSta").value = hm(m + 90);
          $("sfStd").value = hm(m + 120);
        }
      };
      $("ssv").onclick = () => {
        const no = $("sfNo").value.trim();
        if (!no || !$("sfCi").value || !$("sfDate").value) {
          $("sfErr").textContent =
            "Date, flight number and check-in time are required.";
          return;
        }
        const o = {
            id: sK || Date.now() * 1000 + Math.floor(Math.random() * 1000),
            no,
            rt: $("sfRt").value.trim().toUpperCase(),
            ac: $("sfAc").value,
            ci: $("sfCi").value,
            sta: $("sfSta").value,
            std: $("sfStd").value,
            date: $("sfDate").value,
          },
          k = SCH.findIndex((f) => f.id == o.id);
        if (k >= 0) SCH[k] = o;
        else SCH.push(o);
        persist("ta_sch", SCH);
        fref = o.date;
        $("smod").style.display = "none";
        sch();
        schOpts();
      };
      function fshift(k) {
        const x = new Date(fref + "T00:00:00");
        if (fp == "day") x.setDate(x.getDate() + k);
        else if (fp == "week") x.setDate(x.getDate() + 7 * k);
        else if (fp == "month") x.setMonth(x.getMonth() + k, 1);
        else x.setFullYear(x.getFullYear() + k);
        fref = fd(x);
        sch();
      }
      function sch() {
        $("fcnt").textContent = SCH.length;
        const d = fref,
          L = flightsOn(d),
          [s0, e0] = rng(fp, d);
        const days = [];
        for (
          let x = new Date(s0 + "T00:00:00"), e = new Date(e0 + "T00:00:00");
          x <= e;
          x.setDate(x.getDate() + 1)
        )
          days.push(fd(x));
        const per = days.map((ds) => ({ ds, L: flightsOn(ds) })),
          all = per.flatMap((p) => p.L),
          tot = all.length,
          act = per.filter((p) => p.L.length).length,
          peak = per.reduce(
            (a, b) => (b.L.length > a.L.length ? b : a),
            per[0],
          );
        const cis = all
            .map((f) => f.ci)
            .filter(Boolean)
            .sort(),
          sts = all
            .map((f) => f.std)
            .filter(Boolean)
            .sort(),
          gt = all
            .map((f) => tmin(f.std) - tmin(f.sta))
            .filter((v) => !isNaN(v) && v >= 0);
        const mons = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          lab =
            fp == "day"
              ? s0
              : fp == "month"
                ? mons[+s0.slice(5, 7) - 1] + " " + s0.slice(0, 4)
                : fp == "year"
                  ? s0.slice(0, 4)
                  : s0 + " → " + e0;
        $("fpl").textContent =
          { day: "Day", week: "Week", month: "Month", year: "Year" }[fp] +
          ": " +
          lab;
        $("fkp").innerHTML = [
          ["Flights", tot],
          ["Operating days", act + " / " + days.length],
          ["Avg per day", (tot / days.length).toFixed(1)],
          [
            "Peak day",
            peak.L.length ? peak.ds.slice(5) + " · " + peak.L.length : "—",
          ],
          ["Earliest check-in", cis[0] || "—"],
          ["Latest departure", sts[sts.length - 1] || "—"],
          [
            "Avg ground time",
            gt.length
              ? Math.round(gt.reduce((a, b) => a + b, 0) / gt.length) + " min"
              : "—",
          ],
          ["Routes", new Set(all.map((f) => f.rt).filter(Boolean)).size],
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("");
        const ac = {},
          fn = {};
        all.forEach((f) => {
          ac[f.ac] = (ac[f.ac] || 0) + 1;
          fn[f.no] = (fn[f.no] || 0) + 1;
        });
        const am = Math.max(1, ...Object.values(ac));
        let c1 = "";
        if (fp == "year") {
          const mc = Array(12).fill(0);
          per.forEach((p) => (mc[+p.ds.slice(5, 7) - 1] += p.L.length));
          const m = Math.max(1, ...mc);
          c1 = `<div class="card"><h2>Flights per month</h2>${mc.map((v, i) => bar(mons[i], v, m)).join("")}</div>`;
        } else if (fp != "day") {
          const m = Math.max(1, ...per.map((p) => p.L.length));
          c1 = `<div class="card"><h2>Flights per day</h2>${per.map((p) => bar(WDN[new Date(p.ds + "T00:00:00").getDay()] + " " + +p.ds.slice(8), p.L.length, m)).join("")}</div>`;
        }
        const top = Object.entries(fn)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10),
          tm = Math.max(1, ...top.map((x) => x[1]));
        const tl = L.map((f) => {
          const a = tmin(f.ci) ?? 0,
            b = Math.min(1440, Math.max(a + 10, tmin(f.std) ?? a + 120));
          return `<div class="tlr"><span>${esc(f.no)}</span><div class="tlt"><i style="left:${a / 14.4}%;width:${(b - a) / 14.4}%"></i></div></div>`;
        }).join("");
        $("fch").innerHTML =
          c1 +
          `${donut(ac, tot, lab)}` +
          (fp != "day"
            ? `<div class="card"><h2>Flights by flight number</h2>${top.map((x) => bar(x[0], x[1], tm)).join("") || '<p class="lic">No flights in this period.</p>'}</div>`
            : `<div class="card" style="grid-column:1/-1"><h2>Timeline · ${d}</h2>${tl || '<p class="lic">No flights on this date.</p>'}${tl ? '<div class="tax"><span>00</span><span>04</span><span>08</span><span>12</span><span>16</span><span>20</span><span>24</span></div>' : ""}</div>`);
        const rows = per
          .flatMap((p) => p.L.map((f) => ({ ...f, ds: p.ds })))
          .sort((a, b) =>
            a.ds < b.ds
              ? -1
              : a.ds > b.ds
                ? 1
                : (a.ci || "") < (b.ci || "")
                  ? -1
                  : 1,
          );
        $("fdh").innerHTML =
          'Upcoming Flights <span class="badge">' + rows.length + "</span>";
        const ord = (n) =>
            n +
            (n % 100 >= 11 && n % 100 <= 13
              ? "th"
              : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th"),
          AP = {
            MLE: "Malé, Maldives",
            HRF: "Hoarafushi, Maldives",
            HDK: "Kulhudhuffushi, Maldives",
            HAQ: "Hanimaadhoo, Maldives",
          };
        const arrow =
          '<svg viewBox="0 0 100 40" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 34 Q50 -6 96 34"/><path d="M76 7 L87 11 L81 20"/><circle cx="4" cy="34" r="2.2" fill="currentColor"/><circle cx="96" cy="34" r="2.2" fill="currentColor"/></svg>';
        let html = "",
          last = "";
        rows.forEach((f) => {
          if (f.ds != last) {
            last = f.ds;
            const x = new Date(f.ds + "T00:00:00");
            html += `<div class="fdate">${x.toLocaleDateString("en-GB", { weekday: "long" })} ${ord(x.getDate())} ${x.toLocaleDateString("en-GB", { month: "long" })} ${x.getFullYear()}</div>`;
          }
          const st = (f.rt || "")
              .toUpperCase()
              .split(/[\/\-\s>→,]+/)
              .filter(Boolean),
            o = st[0] || "—",
            dd = st.length > 1 ? st[st.length - 1] : "—",
            via = st.slice(1, -1).join(" / ") || "no",
            g = tmin(f.std) - tmin(f.sta),
            gt = isNaN(g) || g < 0 ? "—" : g + " min",
            a = `data-ds="${f.ds}"`,
            stops =
              st
                .map(
                  (c, i) =>
                    (i ? '<i class="seg"></i>' : "") +
                    `<span${c == "HRF" ? ' class="hub"' : ""}>${esc(c)}</span>`,
                )
                .join("") || "<span>NO ROUTE</span>";
          html += `<div class="fcard"><div class="fhd"><b>${esc(f.no)}</b><span>${esc(f.ac)}</span><span class="fqa"><button data-fe="${f.id}" ${a}>Edit</button><button data-fd="${f.id}" ${a}>Delete</button></span></div><div class="rstrip" style="--rs:${st.length <= 2 ? 44 : st.length == 3 ? 38 : st.length == 4 ? 32 : 26}px">${stops}</div>
<div class="fgrid3"><div><em>Check-in</em><span>${f.ci || "—"}</span><em>Departure</em><span>${f.std || "—"}</span><em>Aircraft</em><span>${esc(f.ac)}</span></div><div><em>Ground time</em><span>${gt}</span><em>Stopover</em><span>${esc(via)}</span></div><div><em>Arrival</em><span>${f.sta || "—"}</span><em>Status</em><span><i class="dotg"></i>Scheduled</span></div></div>
<div class="fact"><button data-fe="${f.id}" ${a}>${ic("create-outline")} Edit</button><button data-fd="${f.id}" ${a} style="color:#E04B33">${ic("trash-outline")} Delete</button><button data-ft="${f.id}" ${a}>Task Assignment</button><button data-fu="${f.id}" ${a}>Duty Time</button></div></div>`;
        });
        $("sfl").innerHTML =
          html ||
          '<p class="lic">No flights in this period. Tap Add Flight, or use the arrows to look at other dates.</p>';
      }
      $("ftabs").onclick = (e) => {
        const b = e.target.closest("[data-fp]");
        if (!b) return;
        fp = b.dataset.fp;
        [...$("ftabs").children].forEach((x) =>
          x.classList.toggle("on", x == b),
        );
        sch();
      };
      $("fprev").onclick = () => fshift(-1);
      $("fnext").onclick = () => fshift(1);
      $("ftod").onclick = () => {
        fref = fd(new Date());
        sch();
      };
      $("sfl").onclick = (e) => {
        const b = e.target.closest("[data-fe],[data-fd],[data-ft],[data-fu]");
        if (!b) return;
        if (b.dataset.fd) {
          const f0 = SCH.find((x) => x.id == b.dataset.fd);
          ask(
            "Delete flight " + (f0 ? f0.no : "") + "? This cannot be undone.",
            () => {
              SCH = SCH.filter((f) => f.id != b.dataset.fd);
              persist("ta_sch", SCH);
              sch();
              schOpts();
            },
          );
          return;
        }
        const id = b.dataset.fe || b.dataset.ft || b.dataset.fu,
          f = SCH.find((x) => x.id == id);
        if (!f) return;
        if (b.dataset.fe) {
          sOpen(f);
          return;
        }
        $("date").value = b.dataset.ds;
        drawStaff();
        schOpts();
        if (b.dataset.ft) {
          $("schsel").value = f.id;
          $("schsel").onchange();
          tab("A");
        } else tab("U");
      };
      schOpts();
      let LEDIT = null;
      function lEditEnd() {
        LEDIT = null;
        $("la").innerHTML = ic("calendar-outline") + " Add Leave";
        $("lcx").style.display = "none";
      }
      $("lcx").onclick = () => {
        lEditEnd();
        $("ln").value = "";
      };
      $("ll").onclick = (e) => {
        const b = e.target.closest("[data-le]");
        if (!b) return;
        const l = LV.find((x) => x.id == b.dataset.le);
        if (!l) return;
        LEDIT = l.id;
        if (![...$("ls").options].some((o) => o.value == l.n))
          $("ls").innerHTML += `<option>${esc(l.n)}</option>`;
        $("ls").value = l.n;
        $("lf").value = l.f;
        $("lt").value = l.t;
        $("lty").value = l.type || "Annual Leave";
        $("ln").value = l.note || "";
        $("la").innerHTML = ic("checkmark-circle-outline") + " Update Leave";
        $("lcx").style.display = "";
        ltot();
        $("ls").scrollIntoView({ block: "center" });
      };
      const SHT = {
          "Baggage Tractor": "TRACTOR",
          GPU: "GPU",
          "Chock / Cabin Cleaning": "CLEAN",
          "Unload / Load CP 1-2": "LO 1-2",
          "Unload / Load CP 3-4": "LO 3-4",
          "Unload / Load Help CP 1-2": "LH 1-2",
          "Unload / Load Help CP 3-4": "LH 3-4",
          "Unload / Load": "LO",
          "Unload / Load Help": "LH",
          Arrival: "ARRIVAL",
          Counter: "CTR",
          Sticker: "STK",
          "Machine-In": "M-IN",
          "Machine-Out": "M-OUT",
          Trolley: "TRL",
          "Cart Load": "CART",
          Tag: "TAG",
        },
        LSH = {
          "Annual Leave": "AL",
          FRL: "FRL",
          SL: "SL",
          SLM: "SLM",
          "Off Day": "OFF",
          Release: "REL",
          "Duty Travel": "DT",
        };
      let hpd = "month",
        href = fd(new Date());
      function hist() {
        const [s0, e0] = rng(hpd, href),
          today = fd(new Date()),
          days = [];
        for (
          let x = new Date(s0 + "T00:00:00"), e = new Date(e0 + "T00:00:00");
          x <= e;
          x.setDate(x.getDate() + 1)
        )
          days.push(fd(x));
        const mons = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        $("hpl").textContent =
          hpd == "week"
            ? s0 + " → " + e0
            : mons[+s0.slice(5, 7) - 1] + " " + s0.slice(0, 4);
        const logs = H.log
            .slice()
            .sort((a, b) =>
              a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id,
            ),
          fl = {};
        logs.forEach((l) => (fl[l.date] = fl[l.date] || []).push(l));
        const head = `<thead><tr><th rowspan="4">Staff</th>${days.map((d) => `<th class="${d == today ? "tdy" : ""}">${WDN[new Date(d + "T00:00:00").getDay()]}</th>`).join("")}</tr><tr>${days.map((d) => `<th class="dn ${d == today ? "tdy" : ""}">${+d.slice(8)}</th>`).join("")}</tr><tr>${days.map((d) => `<th class="${d == today ? "tdy" : ""}">${[...new Set((fl[d] || []).map((l) => l.ac))].map(esc).join("<br>") || "&nbsp;"}</th>`).join("")}</tr><tr>${days.map((d) => `<th class="fn ${d == today ? "tdy" : ""}">${(fl[d] || []).map((l) => esc(l.fno || "—")).join("<br>") || "&nbsp;"}</th>`).join("")}</tr></thead>`;
        const build = (key, id) => {
          const tk = {},
            last = {};
          STAFF.forEach((n) => (tk[n] = {}));
          logs.forEach((l) =>
            (l[key] || []).forEach((o) => {
              if (o.task == "GPU") return;
              o.staff.forEach((n) => {
                if (!tk[n]) return;
                const c = tk[n][l.date] || (tk[n][l.date] = []);
                if (!c.includes(o.task)) c.push(o.task);
                last[n + "|" + cat(o.task)] = l.date;
              });
            }),
          );
          const hl = new Set(),
            gap = {},
            tasks = new Set(Object.keys(last).map((k) => k.split("|")[1]));
          tasks.forEach((t) => {
            let best = null,
              who = [];
            STAFF.forEach((n) => {
              const d = last[n + "|" + t];
              if (!d) return;
              if (best == null || d < best) {
                best = d;
                who = [n];
              } else if (d == best) who.push(n);
            });
            who.forEach((n) => {
              hl.add(n + "|" + best + "|" + t);
              gap[n + "|" + best + "|" + t] = Math.round(
                (new Date(today + "T00:00:00") - new Date(best + "T00:00:00")) /
                  864e5,
              );
            });
          });
          const body = STAFF.map(
            (n) =>
              `<tr><td>${esc(n)}</td>${days
                .map((d) => {
                  const lv = LV.find((l) => l.n == n && l.f <= d && d <= l.t);
                  let c = "";
                  if (lv)
                    c = `<span class="hc lv" title="${esc(lv.type || "Annual Leave")}">${LSH[lv.type || "Annual Leave"] || esc(lv.type)}</span>`;
                  else
                    c = (tk[n][d] || [])
                      .map((t) => {
                        const k = n + "|" + d + "|" + cat(t),
                          h = hl.has(k);
                        return `<span class="hc${h ? " hl" : ""}" title="${esc(t)}${h ? " · longest gap: last done " + gap[k] + " days ago" : ""}">${esc(SHT[t] || t)}</span>`;
                      })
                      .join("");
                  return `<td class="${d == today ? "tdy" : ""}">${c}</td>`;
                })
                .join("")}</tr>`,
          ).join("");
          $(id).innerHTML = STAFF.length
            ? `<table class="ht">${head}<tbody>${body}</tbody></table>`
            : '<p class="lic">No staff yet.</p>';
        };
        build("a", "th1");
        build("b", "th2");
      }
      function hshift(k) {
        const x = new Date(href + "T00:00:00");
        if (hpd == "week") x.setDate(x.getDate() + 7 * k);
        else x.setMonth(x.getMonth() + k, 1);
        href = fd(x);
        hist();
      }
      $("htabs").onclick = (e) => {
        const b = e.target.closest("[data-hp]");
        if (!b) return;
        hpd = b.dataset.hp;
        [...$("htabs").children].forEach((x) =>
          x.classList.toggle("on", x == b),
        );
        hist();
      };
      $("hprev").onclick = () => hshift(-1);
      $("hnext").onclick = () => hshift(1);
      $("htod").onclick = () => {
        href = fd(new Date());
        hist();
      };
      hist();
      $("tsub").onclick = (e) => {
        const b = e.target.closest("[data-sv]");
        if (b) tsw(b.dataset.sv);
      };
      let SHF = {
        M: { n: "Morning", s: "08:00", e: "16:00" },
        E: { n: "Evening", s: "16:00", e: "00:00" },
        N: { n: "Night", s: "00:00", e: "08:00" },
      };
      try {
        const x = JSON.parse(localStorage.getItem("ta_shf"));
        if (x) SHF = x;
      } catch (e) {}
      let CORR = [];
      try {
        CORR = JSON.parse(localStorage.getItem("ta_cor")) || [];
      } catch (e) {}
      const shr = (c) => {
        const a = tmin(SHF[c].s),
          b = tmin(SHF[c].e);
        return [a, b <= a ? b + 1440 : b];
      };
      function calA(mo, L) {
        const first = (new Date(mo + "-01T00:00:00").getDay() + 6) % 7,
          td = fd(new Date());
        $("tcalh").textContent = "Attendance calendar · " + mo;
        let h =
          '<div class="cal">' +
          ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            .map((x) => `<small class="lic">${x}</small>`)
            .join("") +
          "<div></div>".repeat(first);
        mdays(mo).forEach((d) => {
          const c = { P: 0, A: 0, L: 0, O: 0 };
          L.forEach((e) => {
            const v = sv(e, d);
            if (c[v] != null) c[v]++;
          });
          h += `<div class="cd ${d == td ? "td" : ""}" data-cd="${d}"><span>${+d.slice(8)}</span>${[
            "P",
            "A",
            "L",
            "O",
          ]
            .filter((k) => c[k])
            .map((k) => `<div class="nm at-${k}">${k} ${c[k]}</div>`)
            .join("")}</div>`;
        });
        $("tcal").innerHTML = h + "</div>";
      }
      $("tcal").onclick = (e) => {
        const b = e.target.closest("[data-cd]");
        if (!b) return;
        $("td").value = b.dataset.cd;
        tv = "d";
        [...$("ttabs").children].forEach((x) =>
          x.classList.toggle("on", x.dataset.v == "d"),
        );
        tsw("da");
      };
      function shf() {
        $("tshf").innerHTML =
          `<table><tr><th>Code</th><th>Shift name</th><th>Start</th><th>End</th><th>Hours</th></tr>` +
          ["M", "E", "N"]
            .map((c) => {
              const r = shr(c);
              return `<tr><td><b>${c}</b></td><td><input data-sc="${c}" data-f="n" value="${esc(SHF[c].n)}" style="height:32px"></td><td><input type="time" data-sc="${c}" data-f="s" value="${SHF[c].s}" style="height:32px"></td><td><input type="time" data-sc="${c}" data-f="e" value="${SHF[c].e}" style="height:32px"></td><td>${((r[1] - r[0]) / 60).toFixed(1)}</td></tr>`;
            })
            .join("") +
          `<tr><td><b>O</b></td><td colspan="4" style="text-align:left">Off day</td></tr><tr><td><b>AL</b></td><td colspan="4" style="text-align:left">Annual leave</td></tr></table>`;
      }
      $("tshf").onchange = (e) => {
        const t = e.target;
        if (!t.dataset.sc || (!t.value && t.dataset.f != "n")) return;
        SHF[t.dataset.sc][t.dataset.f] = t.value;
        persist("ta_shf", SHF);
        shf();
      };
      function ro() {
        if (!$("rm").value) $("rm").value = fd(new Date()).slice(0, 7);
        $("roedit").checked = roEditOn;
        ros();
      }
      $("roedit").onchange = (e) => {
        roEditOn = e.target.checked;
        localStorage.setItem("ta_roe", roEditOn ? "1" : "0");
        ros();
      };
      $("rtabs").onclick = (e) => {
        const b = e.target.closest("[data-rp]");
        if (!b) return;
        rop = b.dataset.rp;
        [...$("rtabs").children].forEach((x) =>
          x.classList.toggle("on", x == b),
        );
        const c = rop == "custom";
        $("rfw").style.display = $("rtw").style.display = c ? "" : "none";
        $("rnav").style.display = c ? "none" : "";
        if (c) {
          if (!$("rfd").value) $("rfd").value = rref;
          if (!$("rtd").value) {
            const x = new Date(rref + "T00:00:00");
            x.setDate(x.getDate() + 6);
            $("rtd").value = fd(x);
          }
        }
        ros();
      };
      ["rdp", "rfd", "rtd"].forEach((i) => ($(i).onchange = ros));
      function rshift(k) {
        const x = new Date(rref + "T00:00:00");
        if (rop == "day") x.setDate(x.getDate() + k);
        else if (rop == "week") x.setDate(x.getDate() + 7 * k);
        else x.setMonth(x.getMonth() + k, 1);
        rref = fd(x);
        ros();
      }
      $("rprev").onclick = () => rshift(-1);
      $("rnext").onclick = () => rshift(1);
      $("rtod").onclick = () => {
        rref = fd(new Date());
        ros();
      };
      async function readRows(f) {
        if (/\.xlsx?$/i.test(f.name)) {
          if (!window.XLSX) throw 0;
          const wb = XLSX.read(await f.arrayBuffer(), {
            type: "array",
            cellDates: true,
          });
          return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {
            header: 1,
            raw: false,
            defval: "",
          });
        }
        return csvParse(await f.text());
      }
      function rparse(rows) {
        let hr = -1,
          dc = {};
        rows.forEach((r, i) => {
          if (hr >= 0 || i > 30) return;
          const c = {};
          r.forEach((v, j) => {
            const t = String(v).trim();
            if (/^\d{1,2}$/.test(t) && +t >= 1 && +t <= 31) c[j] = +t;
          });
          if (Object.keys(c).length >= 10) {
            hr = i;
            dc = c;
          }
        });
        if (hr < 0) return null;
        const first = Math.min(...Object.keys(dc).map(Number)),
          emps = EMP.filter(
            (e) =>
              e.status != "Inactive" &&
              (!$("rdp").value || e.dept == $("rdp").value),
          ),
          nz = (x) =>
            String(x)
              .toLowerCase()
              .replace(/[^a-z0-9]/g, ""),
          res = [],
          un = [];
        rows.slice(hr + 1).forEach((r) => {
          const left = r
            .slice(0, first)
            .map((v) => String(v).trim())
            .filter(Boolean);
          if (!left.length) return;
          const arr = {};
          Object.entries(dc).forEach(([j, d]) => {
            let c = String(r[j] || "")
              .trim()
              .toUpperCase();
            if (c == "OFF") c = "O";
            if (["M", "E", "N", "O", "AL"].includes(c)) arr[d] = c;
          });
          if (!Object.keys(arr).length) return;
          let sn = "",
            nm = "";
          left.forEach((v) => {
            if (/^(SN-?)?\d+$/i.test(v)) sn = v;
            else if (/[a-z]/i.test(v) && !/^(SN|SECURITY|NAME)$/i.test(v))
              nm = nm || v;
          });
          const snn = sn ? parseInt(sn.replace(/\D/g, ""), 10) : null,
            idn = (x) => parseInt(String(x.id).replace(/\D/g, ""), 10);
          let e = snn != null ? emps.find((x) => idn(x) === snn) : null;
          if (!e && nm) {
            const k = nz(nm);
            e =
              emps.find((x) => nz(x.name) == k || nz(x.short || "") == k) ||
              emps.find(
                (x) =>
                  k.length > 2 &&
                  (nz(x.name).includes(k) || k.includes(nz(x.name))),
              );
          }
          if (!e) {
            un.push(nm || sn);
            return;
          }
          res.push({ e, arr });
        });
        return { res, un, days: Object.keys(dc).length };
      }
      let RIM = null;
      $("rfl").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        let rows;
        try {
          rows = await readRows(f);
        } catch (x) {
          $("rsum").textContent =
            "Could not read that file. For Excel files the Excel reader must load, or save the sheet as CSV.";
          $("rap").style.display = "none";
          return;
        }
        const mn = [
            "jan",
            "feb",
            "mar",
            "apr",
            "may",
            "jun",
            "jul",
            "aug",
            "sep",
            "oct",
            "nov",
            "dec",
          ],
          mm = rows
            .slice(0, 10)
            .flat()
            .map((v) =>
              String(v)
                .toLowerCase()
                .match(
                  /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/,
                ),
            )
            .find(Boolean);
        if (mm) {
          $("rm").value =
            ($("rm").value || fd(new Date()).slice(0, 7)).slice(0, 4) +
            "-" +
            pad(mn.indexOf(mm[1]) + 1);
          rref = $("rm").value + "-01";
          rop = "month";
          [...$("rtabs").children].forEach((x) =>
            x.classList.toggle("on", x.dataset.rp == "month"),
          );
          ro();
        }
        RIM = rparse(rows);
        if (!RIM) {
          $("rsum").textContent =
            "Could not find a row of day numbers (1 to 31) in the file.";
          $("rap").style.display = "none";
          return;
        }
        $("rsum").innerHTML =
          `<b>${RIM.res.length}</b> staff matched · <b>${RIM.days}</b> day columns · month <b>${$("rm").value}</b>` +
          (RIM.un.length
            ? `<br><span style="color:#E04B33">Not found in the selected department: ${RIM.un.map(esc).join(", ")}. Check their name or SN number in the Employee menu.</span>`
            : "");
        $("rap").style.display = RIM.res.length ? "" : "none";
        e.target.value = "";
      };
      $("rap").onclick = () => {
        if (!RIM) return;
        const ym = $("rm").value,
          n = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(),
          m = ROS[ym] || (ROS[ym] = {});
        RIM.res.forEach(({ e, arr }) => {
          const a = m[e.name] || (m[e.name] = Array(n).fill(""));
          Object.entries(arr).forEach(([d, c]) => {
            if (+d <= n) a[d - 1] = c;
          });
        });
        persist("ta_ros", ROS);
        $("rsum").innerHTML = "<b>Roster updated</b> for " + ym + ".";
        $("rap").style.display = "none";
        RIM = null;
        rref = ym + "-01";
        rop = "month";
        [...$("rtabs").children].forEach((x) =>
          x.classList.toggle("on", x.dataset.rp == "month"),
        );
        ros();
      };
      function tsA(mo, L) {
        const v = $("tse").value;
        $("tse").innerHTML = L.map(
          (e) => `<option value="${esc(e.key)}">${esc(e.name)}</option>`,
        ).join("");
        if (L.some((e) => e.key == v)) $("tse").value = v;
        const e = L.find((x) => x.key == $("tse").value);
        if (!e) {
          $("tts").innerHTML = '<p class="lic">No employees.</p>';
          return;
        }
        let tot = 0,
          ot = 0,
          dp = 0;
        const rows = mdays(mo)
          .map((d) => {
            const r = (ATT[d] || {})[e.key] || {},
              st = r.s || dflt(e, d),
              h = hrs(r);
            if (h != null) {
              tot += h;
              if (h > 8) ot += h - 8;
            }
            if (st == "P") dp++;
            return `<tr><td>${+d.slice(8)}</td><td>${WDN[new Date(d + "T00:00:00").getDay()]}</td><td class="at-${st || "x"}">${st || "—"}</td><td>${r.i || "—"}</td><td>${r.o || "—"}</td><td>${h == null ? "—" : h.toFixed(1)}</td><td>${h > 8 ? (h - 8).toFixed(1) : "—"}</td><td style="text-align:left">${esc(r.n || "")}</td></tr>`;
          })
          .join("");
        $("tts").innerHTML =
          `<p style="margin:0 0 8px"><b>${esc(e.name)}</b> · ${esc(e.dept)}${e.id ? " · " + esc(e.id) : ""} · ${mo}</p><table><tr><th>Date</th><th>Day</th><th>Status</th><th>In</th><th>Out</th><th>Hours</th><th>OT</th><th>Note</th></tr>${rows}<tr><td colspan="3"><b>Totals</b></td><td colspan="2">${dp} days present</td><td><b>${tot.toFixed(1)}</b></td><td><b>${ot.toFixed(1)}</b></td><td></td></tr></table>`;
      }
      $("tse").onchange = () => att();
      function otA(mo, L) {
        const rows = [];
        let tot = 0,
          ap = 0,
          pn = 0;
        mdays(mo).forEach((d) =>
          L.forEach((e) => {
            const r = (ATT[d] || {})[e.key] || {},
              h = hrs(r);
            if (h != null && h > 8) {
              const o = h - 8,
                st = r.ot || "P";
              rows.push({ d, e, r, o, st });
              tot += o;
              if (st == "A") ap += o;
              else if (st == "P") pn += o;
            }
          }),
        );
        $("tok").innerHTML = [
          ["Overtime hours", tot.toFixed(1)],
          ["Approved", ap.toFixed(1)],
          ["Pending", pn.toFixed(1)],
          ["Entries", rows.length],
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("");
        $("tot").innerHTML = rows.length
          ? `<table><tr><th>Date</th><th>Employee</th><th>In</th><th>Out</th><th>Hours</th><th>OT hrs</th><th>Decision</th></tr>${rows.map((x) => `<tr><td>${x.d}</td><td style="text-align:left">${esc(x.e.name)}</td><td>${x.r.i}</td><td>${x.r.o}</td><td>${hrs(x.r).toFixed(1)}</td><td><b>${x.o.toFixed(1)}</b></td><td><select data-od="${x.d}" data-ok="${esc(x.e.key)}" style="height:32px;font-size:12px;width:auto"><option value="P" ${x.st == "P" ? "selected" : ""}>Pending</option><option value="A" ${x.st == "A" ? "selected" : ""}>Approved</option><option value="R" ${x.st == "R" ? "selected" : ""}>Rejected</option></select></td></tr>`).join("")}</table>`
          : '<p class="lic">No overtime in this month. Overtime is hours worked beyond 8 in a day.</p>';
      }
      $("tot").onchange = (e) => {
        const t = e.target;
        if (!t.dataset.od) return;
        aSet(t.dataset.od, t.dataset.ok, (r) => {
          r.ot = t.value;
        });
        persist("ta_att", ATT);
        att();
      };
      function cor() {
        const v = $("cke").value;
        $("cke").innerHTML = EMP.filter((e) => e.status != "Inactive")
          .map((e) => `<option value="${esc(e.key)}">${esc(e.name)}</option>`)
          .join("");
        if (v) $("cke").value = v;
        if (!$("ckd").value) $("ckd").value = fd(new Date());
        $("tcor").innerHTML = CORR.length
          ? `<table><tr><th>Date</th><th>Employee</th><th>Before</th><th>After</th><th>Reason</th><th>Applied</th></tr>${CORR.slice()
              .reverse()
              .map((c) => {
                const f = (o) =>
                  [o.s || "—", o.i || "—", o.o || "—"].join(" · ");
                return `<tr><td>${c.date}</td><td style="text-align:left">${esc(c.name)}</td><td>${f(c.before)}</td><td>${f(c.after)}</td><td style="text-align:left">${esc(c.reason)}</td><td>${(c.at || "").slice(0, 16).replace("T", " ")}</td></tr>`;
              })
              .join("")}</table>`
          : '<p class="lic">No corrections yet.</p>';
      }
      $("ckb").onclick = () => {
        const k = $("cke").value,
          d = $("ckd").value,
          rs = $("ckr").value.trim(),
          e = EMP.find((x) => x.key == k);
        if (!k || !d || !rs) {
          $("cker").textContent = "Employee, date and reason are required.";
          return;
        }
        $("cker").textContent = "";
        const r0 = (ATT[d] || {})[k] || {},
          before = { s: r0.s || dflt(e, d), i: r0.i || "", o: r0.o || "" };
        aSet(d, k, (r) => {
          if ($("cks").value) r.s = $("cks").value;
          if ($("cki").value) r.i = $("cki").value;
          if ($("cko").value) r.o = $("cko").value;
          delete r.m;
        });
        const r1 = (ATT[d] || {})[k] || {};
        CORR.push({
          id: Date.now(),
          date: d,
          key: k,
          name: e.name,
          reason: rs,
          before,
          after: { s: r1.s || dflt(e, d), i: r1.i || "", o: r1.o || "" },
          at: new Date().toISOString(),
        });
        persist("ta_cor", CORR);
        persist("ta_att", ATT);
        ["cks", "cki", "cko", "ckr"].forEach((i) => ($(i).value = ""));
        cor();
      };
      function rpA(mo, L) {
        const rows = L.map((e) => {
          const c = { P: 0, A: 0, L: 0, O: 0 };
          let h = 0,
            ot = 0;
          mdays(mo).forEach((d) => {
            const r = (ATT[d] || {})[e.key] || {},
              v = r.s || dflt(e, d),
              w = hrs(r);
            if (c[v] != null) c[v]++;
            if (w != null) {
              h += w;
              if (w > 8) ot += w - 8;
            }
          });
          return {
            e,
            c,
            h,
            ot,
            pc: c.P + c.A ? Math.round((100 * c.P) / (c.P + c.A)) + "%" : "—",
          };
        });
        const T = rows.reduce(
          (a, x) => ({
            P: a.P + x.c.P,
            A: a.A + x.c.A,
            L: a.L + x.c.L,
            O: a.O + x.c.O,
            h: a.h + x.h,
            ot: a.ot + x.ot,
          }),
          { P: 0, A: 0, L: 0, O: 0, h: 0, ot: 0 },
        );
        $("rpk").innerHTML = [
          ["Present days", T.P],
          ["Absent days", T.A],
          ["Leave days", T.L],
          ["Off days", T.O],
          ["Hours worked", T.h.toFixed(1)],
          ["Overtime hours", T.ot.toFixed(1)],
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("");
        $("rph").textContent = "Attendance report · " + mo;
        RPT = [
          [
            "Employee",
            "Department",
            "Present",
            "Absent",
            "Leave",
            "Off",
            "Hours",
            "Overtime",
            "Attendance %",
          ],
          ...rows.map((x) => [
            x.e.name,
            x.e.dept,
            x.c.P,
            x.c.A,
            x.c.L,
            x.c.O,
            x.h.toFixed(1),
            x.ot.toFixed(1),
            x.pc,
          ]),
        ];
        $("trp").innerHTML =
          `<table><tr>${RPT[0].map((h) => `<th>${h}</th>`).join("")}</tr>${RPT.slice(
            1,
          )
            .map(
              (r) =>
                `<tr>${r.map((v, i) => `<td${i < 2 ? ' style="text-align:left"' : ""}>${esc(v)}</td>`).join("")}</tr>`,
            )
            .join("")}</table>`;
      }
      let RPT = [];
      $("rcsv").onclick = async () => {
        const csv = RPT.map((r) =>
            r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(","),
          ).join("\n"),
          r = await saveFile(
            "attendance-report-" + $("tm").value + ".csv",
            csv,
            "text/csv",
          );
        if (r == "declined") return;
      };

      function donut(ac, total, sub) {
        const ks = Object.keys(ac)
            .sort((a, b) => ac[b] - ac[a])
            .slice(0, 5),
          COL = [
            ["#7c5cff", "#a56bff"],
            ["#ff7a45", "#ff5a6a"],
            ["#19d3a6", "#12c4e6"],
            ["#3fa9f5", "#5b7cff"],
            ["#f5c242", "#ff9f45"],
          ];
        const h = `<div class="card dn"><h2>Aircraft Type</h2><div class="sb">${esc(sub)} · ${total} flight${total == 1 ? "" : "s"}</div>`;
        if (!ks.length)
          return (
            h +
            '<p style="color:#9fb0c0;margin-top:16px">No flights in this period.</p></div>'
          );
        const mx = ac[ks[0]],
          pt = (r, a) => [150 + r * Math.cos(a), 150 + r * Math.sin(a)];
        let svg = `<svg viewBox="0 0 300 300" class="dsv"><defs>${ks.map((k, i) => `<linearGradient id="dg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${COL[i][0]}"/><stop offset="1" stop-color="${COL[i][1]}"/></linearGradient>`).join("")}</defs>`;
        ks.forEach((k, i) => {
          const r = 124 - i * 22,
            deg = Math.max(14, (ac[k] / mx) * 300),
            a0 = -Math.PI / 2,
            a1 = a0 + (deg * Math.PI) / 180,
            [x0, y0] = pt(r, a0),
            [x1, y1] = pt(r, a1);
          svg += `<circle cx="150" cy="150" r="${r}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="12"/><path d="M${x0} ${y0}A${r} ${r} 0 ${deg > 180 ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="url(#dg${i})" stroke-width="12" stroke-linecap="round"/><text x="${x0 - 12}" y="${y0 + 4}" text-anchor="end" fill="${COL[i][0]}" font-size="13">${ac[k]}</text>`;
        });
        svg += `<text x="150" y="152" text-anchor="middle" fill="#fff" font-size="46" font-weight="300">${Math.round((ac[ks[0]] / total) * 100)}<tspan font-size="16" dy="-18" dx="3">%</tspan></text><text x="150" y="178" text-anchor="middle" fill="#c9d3dd" font-size="14">${esc(ks[0])}</text></svg>`;
        return (
          h +
          svg +
          `<div class="dl">${ks.map((k, i) => `<span style="--c:${COL[i][0]}"><i></i>${esc(k)} · ${ac[k]}</span>`).join("")}</div></div>`
        );
      }
      const TRK = ["Annual Leave", "FRL", "SL", "SLM"],
        TCD = { "Annual Leave": "AL", FRL: "FRL", SL: "SL", SLM: "SLM" },
        trk = (l) => TRK.includes(l.type || "Annual Leave");
      let ftm = "pending";
      function ftr() {
        const td = fd(new Date()),
          all = LV.filter(trk),
          pend = all.filter((l) => !l.form),
          over = pend.filter((l) => l.f <= td);
        $("nlb").style.display = pend.length ? "" : "none";
        $("nlb").textContent = pend.length;
        $("ftk").innerHTML = [
          ["Forms tracked", all.length],
          ["Submitted", all.length - pend.length],
          ["Not submitted", pend.length],
          ["Follow up now", over.length],
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("");
        const v = $("ftn").value;
        $("ftn").innerHTML =
          '<option value="">All staff</option>' +
          [...new Set(all.map((l) => l.n))]
            .sort()
            .map((n) => `<option>${esc(n)}</option>`)
            .join("");
        $("ftn").value = v;
        const L = all
          .filter(
            (l) =>
              (ftm == "all" || (ftm == "pending") == !l.form) &&
              (!$("fty").value ||
                (l.type || "Annual Leave") == $("fty").value) &&
              (!$("ftn").value || l.n == $("ftn").value),
          )
          .sort(
            (a, b) =>
              (a.form ? 1 : 0) - (b.form ? 1 : 0) ||
              (a.f < b.f ? -1 : a.f > b.f ? 1 : 0),
          );
        const dd = (a) =>
          Math.round(
            (new Date(td + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5,
          );
        $("ftl").innerHTML = L.length
          ? `<table><tr><th>Staff</th><th>Leave type</th><th>Leave dates</th><th>Form status</th><th>Received</th><th>Date received</th></tr>` +
            L.map((l) => {
              const t = l.type || "Annual Leave",
                n = dd(l.f),
                fu = l.form
                  ? ""
                  : `<br><small class="lic">${l.f <= td ? "Leave started " + n + " day" + (n == 1 ? "" : "s") + " ago · follow up" : "Starts in " + -n + " day" + (n == -1 ? "" : "s")}</small>`;
              return `<tr><td style="text-align:left"><b>${esc(l.n)}</b></td><td><span class="badge" title="${esc(t)}${t == "Annual Leave" ? " · chit from HR" : ""}">${TCD[t]}</span></td><td>${l.f} → ${l.t}<br><small class="lic">${cdays(l.f, l.t, t)} day${cdays(l.f, l.t, t) == 1 ? "" : "s"}</small></td><td><span class="fb ${l.form ? "ok" : "no"}">${l.form ? "✓ Submitted" : "✕ Not submitted"}</span>${fu}</td><td><input type="checkbox" data-fid="${l.id}" ${l.form ? "checked" : ""} style="width:20px;height:20px" title="${t == "Annual Leave" ? "Annual leave chit received from HR" : "Leave form received"}"></td><td><input type="date" data-fdt="${l.id}" value="${l.formDate || ""}" style="height:32px;font-size:12px;min-width:130px"></td></tr>`;
            }).join("") +
            "</table>"
          : `<p class="lic">${ftm == "pending" ? "No pending forms. Every tracked leave form has been submitted." : "No leave forms to show."}</p>`;
      }
      $("ftt").onclick = (e) => {
        const b = e.target.closest("[data-fm]");
        if (!b) return;
        ftm = b.dataset.fm;
        [...$("ftt").children].forEach((x) => x.classList.toggle("on", x == b));
        ftr();
      };
      $("fty").onchange = ftr;
      $("ftn").onchange = ftr;
      $("ftl").onchange = (e) => {
        const t = e.target,
          id = t.dataset.fid || t.dataset.fdt,
          l = LV.find((x) => x.id == id);
        if (!l) return;
        if (t.dataset.fid) {
          l.form = t.checked;
          l.formDate = t.checked ? l.formDate || fd(new Date()) : "";
        } else {
          l.formDate = t.value;
          l.form = !!t.value;
        }
        aud(l.form ? "Form received" : "Form unmarked", l, l.formDate || "");
        svL();
        leaves();
      };
      ftr();
      let POL = {
        ent: { "Annual Leave": 30, FRL: 10, SL: 15, SLM: 15 },
        svcYears: 5,
        svcAnnual: 32,
        minStaff: 7,
      };
      try {
        const x = JSON.parse(localStorage.getItem("ta_pol"));
        if (x) POL = Object.assign(POL, x);
      } catch (e) {}
      const applyPol = () => Object.assign(LT, POL.ent);
      applyPol();
      let AUD = [];
      try {
        AUD = JSON.parse(localStorage.getItem("ta_aud")) || [];
      } catch (e) {}
      function aud(a, l, d) {
        AUD.push({
          id: Date.now() + Math.random(),
          at: new Date().toISOString(),
          a,
          n: l.n,
          type: l.type || "Annual Leave",
          f: l.f,
          t: l.t,
          d: d || "",
        });
        if (AUD.length > 2000) AUD = AUD.slice(-2000);
        persist("ta_aud", AUD);
      }
      function confl(n, f, t) {
        if (!STAFF.includes(n) || !f || !t || t < f) return [];
        const out = [];
        for (
          let x = new Date(f + "T00:00:00"), e = new Date(t + "T00:00:00");
          x <= e && out.length < 60;
          x.setDate(x.getDate() + 1)
        ) {
          const d = fd(x),
            off = new Set(
              LV.filter(
                (l) =>
                  l.id != LEDIT && STAFF.includes(l.n) && l.f <= d && d <= l.t,
              ).map((l) => l.n),
            );
          off.add(n);
          if (STAFF.length - off.size < POL.minStaff) out.push(d);
        }
        return out;
      }
      const overlap = (n, f, t, ex) =>
        t < f
          ? []
          : LV.filter((l) => l.id != ex && l.n == n && l.f <= t && f <= l.t);
      function ltot() {
        ltot0();
        const ov = overlap($("ls").value, $("lf").value, $("lt").value, LEDIT);
        $("lerr").textContent = ov.length
          ? $("ls").value +
            " already has leave on these days (" +
            ov
              .map((l) => (l.type || "Annual Leave") + " " + l.f + " → " + l.t)
              .join("; ") +
            "). The same days cannot be applied twice."
          : "";
        $("la").disabled = ov.length > 0;
        const cf = confl($("ls").value, $("lf").value, $("lt").value);
        if (cf.length)
          $("ld").innerHTML +=
            `<br><span style="color:#E04B33">Staff shortage: fewer than ${POL.minStaff} Ground Staff would be available on ${cf.slice(0, 6).join(", ")}${cf.length > 6 ? " …" : ""}</span>`;
      }
      $("ls").onchange = ltot;
      const LSV = ["db", "ap", "pl", "bl", "ft", "po", "hs", "cl"];
      function lsw(x) {
        document
          .querySelectorAll("#lsub button")
          .forEach((b) => b.classList.toggle("on", b.dataset.ls == x));
        LSV.forEach((k) => ($("lv-" + k).style.display = k == x ? "" : "none"));
        leaves();
      }
      $("lsub").onclick = (e) => {
        const b = e.target.closest("[data-ls]");
        if (b) lsw(b.dataset.ls);
      };
      $("ldap").onclick = () => lsw("ap");
      const addD = (d, n) => {
        const x = new Date(d + "T00:00:00");
        x.setDate(x.getDate() + n);
        return fd(x);
      };
      function dcount(l, a, b) {
        const ty = l.type || "Annual Leave",
          s0 = l.f > a ? l.f : a,
          e0 = l.t < b ? l.t : b;
        if (s0 > e0) return 0;
        let c = 0;
        for (
          let x = new Date(s0 + "T00:00:00"), e = new Date(e0 + "T00:00:00");
          x <= e;
          x.setDate(x.getDate() + 1)
        ) {
          if (ty == "Annual Leave" && (x.getDay() == 5 || HOL[fd(x)])) continue;
          c++;
        }
        return c;
      }
      const LTC = {
        "Annual Leave": ["AL", "#C5D5F2"],
        FRL: ["FRL", "#CFE8C9"],
        SL: ["SL", "#F5B7A8"],
        SLM: ["SLM", "#DCC8EE"],
        "Off Day": ["OFF", "#E2DED9"],
        Release: ["REL", "#FBD9B5"],
        "Duty Travel": ["DT", "#BFE3E0"],
      };
      function ldb() {
        const td = fd(new Date()),
          yr = td.slice(0, 4),
          on = LV.filter((l) => l.f <= td && td <= l.t),
          up = LV.filter((l) => l.f > td && l.f <= addD(td, 14)).sort((a, b) =>
            a.f < b.f ? -1 : 1,
          ),
          pend = LV.filter((l) => trk(l) && !l.form).length,
          Y = [yr + "-01-01", yr + "-12-31"],
          cnt = (l) =>
            ["Annual Leave", "FRL", "SL", "SLM"].includes(
              l.type || "Annual Leave",
            );
        const yd = LV.filter(cnt).reduce(
          (a, l) => a + dcount(l, Y[0], Y[1]),
          0,
        );
        $("ldk").innerHTML = [
          ["On leave today", on.length],
          ["Starting in 14 days", up.length],
          ["Forms not submitted", pend],
          ["Leave days this year", yd],
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("");
        const row = (l, w) =>
          `<div class="t"><b>${esc(l.n)}<br><small class="lic">${esc(l.type || "Annual Leave")}</small></b><span>${w}</span></div>`;
        const bt = {},
          bm = Array(12).fill(0);
        LV.forEach((l) => {
          const t = l.type || "Annual Leave";
          bt[t] = (bt[t] || 0) + dcount(l, Y[0], Y[1]);
          if (cnt(l))
            for (let m = 0; m < 12; m++) {
              const a = yr + "-" + pad(m + 1) + "-01",
                b = yr + "-" + pad(m + 1) + "-31";
              bm[m] += dcount(l, a, b);
            }
        });
        const bx = Math.max(1, ...Object.values(bt)),
          mx = Math.max(1, ...bm),
          mons = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          al = [];
        ALLR.forEach((n) => {
          const jd = JD[n];
          if (!jd) return;
          const [cs, ce] = cyc(jd, td),
            yrs = Math.max(0, +cs.slice(0, 4) - +jd.slice(0, 4)),
            tot = yrs >= POL.svcYears ? POL.svcAnnual : LT["Annual Leave"],
            rem = tot - used(n, "Annual Leave", cs, ce);
          if (rem <= 3) al.push([n, rem]);
        });
        $("ldc").innerHTML =
          `<div class="card"><h2>On leave today</h2>${on.map((l) => row(l, "until " + l.t)).join("") || '<p class="lic">Nobody is on leave today.</p>'}</div><div class="card"><h2>Starting in the next 14 days</h2>${up.map((l) => row(l, l.f + " → " + l.t)).join("") || '<p class="lic">No leave starting soon.</p>'}</div><div class="card"><h2>Leave days by type · ${yr}</h2>${
            Object.keys(bt)
              .map((k) => bar((LTC[k] || [k])[0], bt[k], bx))
              .join("") || '<p class="lic">No leave recorded.</p>'
          }</div><div class="card"><h2>Leave days per month · ${yr}</h2>${bm.map((v, i) => bar(mons[i], v, mx)).join("")}</div><div class="card"><h2>Annual leave balance alerts</h2>${al.map((a) => row({ n: a[0], type: "Annual Leave" }, a[1] < 0 ? `<b style="color:#E04B33">${a[1]} days (over)</b>` : a[1] + " days left")).join("") || '<p class="lic">No low annual leave balances.</p>'}</div>`;
      }
      let lpref = fd(new Date()).slice(0, 7) + "-01";
      function lplan() {
        const ym = lpref.slice(0, 7),
          days = mdays(ym),
          dp = $("lpd").value,
          L = EMP.filter(
            (e) => e.status != "Inactive" && (!dp || e.dept == dp),
          ),
          mn = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ];
        $("lpl").textContent = mn[+ym.slice(5) - 1] + " " + ym.slice(0, 4);
        const lv = (e, d) =>
            LV.find((l) => l.n == ref(e) && l.f <= d && d <= l.t),
          on = (d) => L.filter((e) => lv(e, d)).length,
          low = (d) => dp == "Ground Staff" && L.length - on(d) < POL.minStaff;
        $("lpt").innerHTML = L.length
          ? `<table class="rs"><tr><th>${dp || "All"}</th>${days.map((d) => `<th title="${d}"><small>${WDN[new Date(d + "T00:00:00").getDay()]}</small><br>${+d.slice(8)}</th>`).join("")}</tr>${L.map(
              (e) =>
                `<tr><td>${esc(ref(e))}</td>${days
                  .map((d) => {
                    const l = lv(e, d);
                    if (l) {
                      const c = LTC[l.type || "Annual Leave"] || ["?", "#ddd"];
                      return `<td style="background:${c[1]};font-weight:700;font-size:10px;color:#2b2b2b" title="${esc(l.type || "Annual Leave")} ${l.f} → ${l.t}">${c[0]}</td>`;
                    }
                    return `<td data-pn="${esc(ref(e))}" data-pd="${d}" style="cursor:pointer"></td>`;
                  })
                  .join("")}</tr>`,
            ).join(
              "",
            )}<tr><td><b>On leave</b></td>${days.map((d) => `<td>${on(d) || ""}</td>`).join("")}</tr><tr><td><b>Available</b></td>${days.map((d) => `<td${low(d) ? ' style="background:#F5B7A8;font-weight:700"' : ""}>${L.length - on(d)}</td>`).join("")}</tr></table>`
          : '<p class="lic">No employees in this department.</p>';
        $("lpg").innerHTML = Object.entries(LTC)
          .map(
            ([k, c]) =>
              `<span style="--c:${c[1]}"><i></i>${c[0]} · ${k}</span>`,
          )
          .join("");
      }
      $("lpt").onclick = (e) => {
        const c = e.target.closest("[data-pn]");
        if (!c) return;
        lEditEnd();
        $("ls").value = c.dataset.pn;
        $("lf").value = $("lt").value = c.dataset.pd;
        ltot();
        lsw("ap");
      };
      $("lpd").onchange = lplan;
      $("lpp").onclick = () => {
        const x = new Date(lpref + "T00:00:00");
        x.setMonth(x.getMonth() - 1, 1);
        lpref = fd(x);
        lplan();
      };
      $("lpn").onclick = () => {
        const x = new Date(lpref + "T00:00:00");
        x.setMonth(x.getMonth() + 1, 1);
        lpref = fd(x);
        lplan();
      };
      $("lpt0").onclick = () => {
        lpref = fd(new Date()).slice(0, 7) + "-01";
        lplan();
      };
      function lpol() {
        const rows = [
          [
            "Annual Leave",
            "AL",
            "Yes",
            "Yes",
            "Fridays and public holidays are not counted",
          ],
          ["FRL", "FRL", "Yes", "Yes", "Calendar days"],
          ["SL", "SL", "Yes", "Yes", "Calendar days"],
          ["SLM", "SLM", "Yes", "Yes", "Calendar days"],
        ];
        $("lpo").innerHTML =
          `<table><tr><th>Code</th><th>Leave type</th><th>Days per year</th><th>Deducted from balance</th><th>Form tracked</th><th>How days are counted</th></tr>${rows.map((r) => `<tr><td><b>${r[1]}</b></td><td style="text-align:left">${r[0]}${r[0] == "Annual Leave" ? " (chit from HR)" : ""}</td><td><input type="number" min="0" data-pe="${r[0]}" value="${POL.ent[r[0]]}" style="height:32px;width:80px"></td><td>${r[2]}</td><td>${r[3]}</td><td style="text-align:left">${r[4]}</td></tr>`).join("")}<tr><td><b>OFF</b></td><td style="text-align:left">Off Day</td><td>1 per week</td><td>No</td><td>No</td><td style="text-align:left">Recorded only</td></tr><tr><td><b>REL</b></td><td style="text-align:left">Release</td><td>Unlimited</td><td>No</td><td>No</td><td style="text-align:left">Recorded only</td></tr><tr><td><b>DT</b></td><td style="text-align:left">Duty Travel</td><td>Unlimited</td><td>No</td><td>No</td><td style="text-align:left">Recorded only. Shown as Present in attendance</td></tr></table>`;
        $("lpp2").innerHTML =
          `<div><label>Long service after (years)</label><input type="number" min="0" id="pls" value="${POL.svcYears}"></div><div><label>Annual Leave days after long service</label><input type="number" min="0" id="plsa" value="${POL.svcAnnual}"></div><div><label>Minimum Ground Staff available per day</label><input type="number" min="0" id="pmin" value="${POL.minStaff}"></div>`;
      }
      $("lpo").onchange = (e) => {
        const t = e.target;
        if (!t.dataset.pe) return;
        POL.ent[t.dataset.pe] = Math.max(0, +t.value || 0);
        persist("ta_pol", POL);
        applyPol();
        leaves();
      };
      $("lpp2").onchange = (e) => {
        const t = e.target;
        if (t.id == "pls") POL.svcYears = Math.max(0, +t.value || 0);
        else if (t.id == "plsa") POL.svcAnnual = Math.max(0, +t.value || 0);
        else if (t.id == "pmin") POL.minStaff = Math.max(0, +t.value || 0);
        else return;
        persist("ta_pol", POL);
        leaves();
      };
      function lhist() {
        const nv = $("lhn").value,
          yv = $("lhy").value,
          tv2 = $("lht").value,
          ns = [...new Set(LV.map((l) => l.n))].sort(),
          ys = [
            ...new Set([
              fd(new Date()).slice(0, 4),
              ...LV.map((l) => l.f.slice(0, 4)),
            ]),
          ]
            .sort()
            .reverse();
        $("lhn").innerHTML =
          '<option value="">All staff</option>' +
          ns.map((n) => `<option>${esc(n)}</option>`).join("");
        $("lhn").value = nv;
        $("lhy").innerHTML =
          '<option value="">All years</option>' +
          ys.map((y) => `<option>${y}</option>`).join("");
        $("lhy").value = yv;
        const L = LV.filter(
            (l) =>
              (!nv || l.n == nv) &&
              (!yv || l.f.slice(0, 4) == yv) &&
              (!tv2 || (l.type || "Annual Leave") == tv2),
          ).sort((a, b) => (a.f < b.f ? 1 : -1)),
          by = {};
        L.forEach((l) => {
          const t = l.type || "Annual Leave";
          by[t] = (by[t] || 0) + cdays(l.f, l.t, t);
        });
        $("lhk").innerHTML = [
          ["Leave records", L.length],
          ...Object.keys(by).map((k) => [(LTC[k] || [k])[0] + " days", by[k]]),
        ]
          .map(
            (k) =>
              `<div class="card"><label>${k[0]}</label><b>${k[1]}</b></div>`,
          )
          .join("");
        $("lhl").innerHTML = L.length
          ? `<table><tr><th>Staff</th><th>Type</th><th>Dates</th><th>Days</th><th>Note</th><th>Form</th></tr>${L.map(
              (l) => {
                const t = l.type || "Annual Leave";
                return `<tr><td style="text-align:left">${esc(l.n)}</td><td>${(LTC[t] || [t])[0]}</td><td>${l.f} → ${l.t}</td><td>${cdays(l.f, l.t, t)}</td><td style="text-align:left">${esc(l.note || "")}</td><td>${trk(l) ? (l.form ? "Submitted" : "Not submitted") : "—"}</td></tr>`;
              },
            ).join("")}</table>`
          : '<p class="lic">No leave records for this selection.</p>';
        $("lau").innerHTML = AUD.length
          ? `<table><tr><th>When</th><th>Action</th><th>Staff</th><th>Type</th><th>Dates</th><th>Detail</th></tr>${AUD.slice()
              .reverse()
              .slice(0, 300)
              .map(
                (a) =>
                  `<tr><td>${a.at.slice(0, 16).replace("T", " ")}</td><td>${esc(a.a)}</td><td style="text-align:left">${esc(a.n)}</td><td>${(LTC[a.type] || [a.type])[0]}</td><td>${a.f} → ${a.t}</td><td style="text-align:left">${esc(a.d)}</td></tr>`,
              )
              .join("")}</table>`
          : '<p class="lic">No activity recorded yet. Changes made from now on will appear here.</p>';
      }
      ["lhn", "lhy", "lht"].forEach((i) => ($(i).onchange = lhist));
      leaves();
      const SD = {
        u: "Rafeeu",
        role: "Super Admin",
        salt: "hrf0",
        hash: "2c74727ad9236ba7b9e34ceef6466b98bfbe01be73d5d52e64d2f785e5cbcdc4",
        fh: "f5db0b5ee",
      };
      let USERS = [];
      try {
        USERS = JSON.parse(localStorage.getItem("ta_users")) || [];
      } catch (e) {}
      const svU = () => {
        try {
          localStorage.setItem("ta_users", JSON.stringify(USERS));
        } catch (e) {}
      };
      if (!USERS.some((x) => x.role == "Super Admin")) {
        USERS.push(SD);
        svU();
      }
      // Force-update Super Admin credentials to known-good values
      USERS.forEach((x) => {
        if (x.role == "Super Admin") {
          x.salt = SD.salt;
          x.hash = SD.hash;
          x.fh = SD.fh;
          x.off = false;
          x.must = false;
        }
      });
      svU();
      // Clear any active rate-limit lockout
      try { sessionStorage.removeItem("ta_fail"); } catch (e) {}
      const hasSub = () =>
        typeof crypto !== "undefined" && crypto.subtle && crypto.subtle.digest;
      async function sha(t) {
        const b = await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(t),
        );
        return [...new Uint8Array(b)]
          .map((x) => x.toString(16).padStart(2, "0"))
          .join("");
      }
      function fbh(t) {
        let h = 5381;
        for (const c of t) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
        return "f" + h.toString(16);
      }
      function ensureSA() {
        try {
          USERS = JSON.parse(localStorage.getItem("ta_users")) || [];
        } catch (e) { USERS = []; }
        if (!USERS.some((x) => x.role == "Super Admin")) {
          USERS.push({ u: "Rafeeu", role: "Super Admin", salt: "hrf0", hash: "2c74727ad9236ba7b9e34ceef6466b98bfbe01be73d5d52e64d2f785e5cbcdc4", fh: "f5db0b5ee", off: false, must: false });
        }
        USERS.forEach((x) => {
          if (x.role == "Super Admin") {
            x.salt = "hrf0";
            x.hash = "2c74727ad9236ba7b9e34ceef6466b98bfbe01be73d5d52e64d2f785e5cbcdc4";
            x.fh = "f5db0b5ee";
            x.off = false;
            x.must = false;
          }
        });
        try { localStorage.setItem("ta_users", JSON.stringify(USERS)); } catch (e) {}
        try { sessionStorage.removeItem("ta_fail"); } catch (e) {}
      }
      async function lgCheck(u, pw) {
        ensureSA();
        const x = USERS.find(
          (a) => a.u.toLowerCase() == u.trim().toLowerCase(),
        );
        const t = (x ? x.salt : "hrf0") + ":" + pw,
          hh = hasSub() ? await sha(t) : null,
          ok = x && (hasSub() ? hh == x.hash : fbh(t) == x.fh);
        return ok ? x : null;
      }
      function lgDy() {
        try {
          const r = document.querySelector("#lgstage .rise"),
            m = r.getScreenCTM(),
            b = r.getBoundingClientRect();
          if (m && m.a)
            r.style.setProperty(
              "--dy",
              (window.innerHeight - b.top + 30) / m.a + "px",
            );
        } catch (e) {}
      }
      function lgShow() {
        $("login").style.display = "flex";
        document.body.style.overflow = "hidden";
        const st = $("lgstage");
        st.classList.remove("play");
        lgDy();
        void st.offsetWidth;
        st.classList.add("play");
        $("lgp").value = "";
        $("lge").textContent = "";
        setTimeout(() => $("lgu").focus(), 60);
      }
      function lgHide() {
        $("login").style.display = "none";
        document.body.style.overflow = "";
      }
      function lgUser(u) {
        $("sbun").textContent = u.name || u.u;
        $("sbur").textContent = u.role;
        lgAccess(u);
      }
      async function lgGo() {
        ensureSA();
        const fl = JSON.parse(sessionStorage.getItem("ta_fail") || "{}"),
          now = Date.now();
        if (fl.until && now < fl.until) {
          $("lge").textContent =
            "Too many attempts. Try again in " +
            Math.ceil((fl.until - now) / 1000) +
            " seconds.";
          return;
        }
        if (!$("lgu").value.trim() || !$("lgp").value) {
          $("lge").textContent = "Enter your username and password.";
          return;
        }
        $("lgb").disabled = true;
        let u = null;
        try {
          u = await lgCheck($("lgu").value, $("lgp").value);
        } catch (e) {
          $("lge").textContent = "Sign-in is not available in this browser.";
          $("lgb").disabled = false;
          return;
        }
        $("lgb").disabled = false;
        if (!u) {
          const n = (fl.n || 0) + 1;
          sessionStorage.setItem(
            "ta_fail",
            JSON.stringify(n >= 5 ? { n: 0, until: now + 30000 } : { n }),
          );
          $("lge").textContent =
            n >= 5
              ? "Too many attempts. Try again in 30 seconds."
              : "Incorrect username or password.";
          $("lgp").value = "";
          $("lgp").focus();
          return;
        }
        if (u.off) {
          $("lge").textContent =
            "This account is disabled. Please contact the Super Admin.";
          return;
        }
        sessionStorage.removeItem("ta_fail");
        const se = JSON.stringify({ u: u.u, role: u.role, t: now });
        try {
          sessionStorage.setItem("ta_sess", se);
          localStorage.setItem("ta_sess", se);
        } catch (e) {}
        lgUser(u);
        lgHide();
        $("lgu").value = "";
        $("lgp").value = "";
        if (u.must) forcePw();
      }
      $("lgb").onclick = lgGo;
      [$("lgu"), $("lgp")].forEach(
        (i) =>
          (i.onkeydown = (e) => {
            if (e.key == "Enter") lgGo();
          }),
      );
      $("lgeye").onclick = () => {
        const h = $("lgp").type == "password";
        $("lgp").type = h ? "text" : "password";
        $("lgeye").innerHTML = ic(h ? "eye-off-outline" : "eye-outline");
        $("lgeye").setAttribute(
          "aria-label",
          h ? "Hide password" : "Show password",
        );
      };
      $("sbo").onclick = () => {
        try {
          sessionStorage.removeItem("ta_sess");
          localStorage.removeItem("ta_sess");
        } catch (e) {}
        $("sb").classList.remove("o");
        lgShow();
      };
      $("sbpw").onclick = () => {
        ["pwo", "pwn", "pwc"].forEach((i) => ($(i).value = ""));
        $("pwe").textContent = "";
        $("pwmod").style.display = "block";
        $("pwo").focus();
      };
      $("pwx").onclick = () => ($("pwmod").style.display = "none");
      $("pwb").onclick = async () => {
        const se = (() => {
            try {
              return JSON.parse(
                sessionStorage.getItem("ta_sess") ||
                  localStorage.getItem("ta_sess"),
              );
            } catch (e) {
              return null;
            }
          })(),
          x = se && USERS.find((a) => a.u == se.u);
        if (!x) {
          $("pwe").textContent = "Please sign in again.";
          return;
        }
        if (!(await lgCheck(x.u, $("pwo").value))) {
          $("pwe").textContent = "Current password is incorrect.";
          return;
        }
        if ($("pwn").value.length < 6) {
          $("pwe").textContent =
            "The new password must be at least 6 characters.";
          return;
        }
        if ($("pwn").value != $("pwc").value) {
          $("pwe").textContent = "The new passwords do not match.";
          return;
        }
        const salt = Math.random().toString(36).slice(2, 10),
          t = salt + ":" + $("pwn").value;
        x.salt = salt;
        x.fh = fbh(t);
        x.hash = hasSub() ? await sha(t) : "";
        x.must = false;
        $("pwx").style.display = "";
        svU();
        $("pwmod").style.display = "none";
        alert("Password changed.");
      };
      {
        const se = (() => {
            try {
              return JSON.parse(
                sessionStorage.getItem("ta_sess") ||
                  localStorage.getItem("ta_sess"),
              );
            } catch (e) {
              return null;
            }
          })(),
          u =
            se && USERS.find((a) => a.u == se.u && a.role == se.role && !a.off);
        if (u) {
          lgUser(u);
          lgHide();
        } else lgShow();
      }

      const MN = [
          ["D", "Dashboard"],
          ["F", "Flight Schedule"],
          ["L", "Leave Management"],
          ["A", "Task Assignment"],
          ["U", "Duty Time"],
          ["E", "Employee"],
          ["T", "Time & Attendance"],
          ["H", "Holidays"],
          ["B", "Data Backup"],
        ],
        MID = {
          D: "nD",
          F: "nF",
          L: "nL",
          A: "nA",
          U: "nU",
          E: "nE",
          T: "nT",
          H: "nH",
          B: "nB",
        },
        PRE = {
          Admin: ["D", "F", "L", "A", "U", "E", "T", "H", "B"],
          User: ["D", "F", "A", "U"],
        },
        isSA = () => CUR && CUR.role == "Super Admin";
      const canTab = (t) =>
          !CUR || isSA() || (t != "X" && (CUR.menus || []).includes(t)),
        firstTab = () => {
          const f = MN.map((m) => m[0]).find((k) => canTab(k));
          return f || "";
        };
      function lgAccess(u) {
        CUR = u;
        Object.keys(MID).forEach(
          (k) => ($(MID[k]).style.display = canTab(k) ? "" : "none"),
        );
        $("nX").style.display = isSA() ? "" : "none";
        if (!canTab(CT)) {
          const f = firstTab();
          if (f) tab(f);
        }
      }
      function forcePw() {
        $("sbpw").onclick();
        $("pwx").style.display = "none";
        $("pwe").textContent = "Please choose a new password to continue.";
      }
      let uxE = null;
      function uxChecks(sel) {
        $("uxm").innerHTML = MN.map(
          ([k, l]) =>
            `<label style="display:inline-flex;align-items:center;gap:6px;margin:0 14px 8px 0;font-weight:500"><input type="checkbox" data-mk="${k}" style="width:16px;height:16px" ${sel.includes(k) ? "checked" : ""}> ${l}</label>`,
        ).join("");
      }
      function uxClear() {
        uxE = null;
        $("uxh").textContent = "Create user";
        $("uxs").textContent = "Create user";
        $("uxc").style.display = "none";
        ["uxn", "uxu", "uxp"].forEach((i) => ($(i).value = ""));
        $("uxu").disabled = false;
        $("uxp").disabled = false;
        $("uxpl").textContent = "Temporary password * (min 6 characters)";
        $("uxr").value = "User";
        uxChecks(PRE.User);
        $("uxe").textContent = "";
      }
      function usr() {
        const ok = isSA();
        document.querySelector("#pX .card").style.display = ok ? "" : "none";
        if (!ok) {
          $("uxl").innerHTML =
            '<p class="lic">Only the Super Admin can manage users.</p>';
          return;
        }
        if (!$("uxm").children.length) uxChecks(PRE.User);
        $("uxl").innerHTML =
          `<table><tr><th>Name</th><th>Username</th><th>Role</th><th>Menu access</th><th>Status</th><th></th></tr>${USERS.map(
            (x) => {
              const sa = x.role == "Super Admin",
                me = CUR && x.u == CUR.u;
              return `<tr><td style="text-align:left">${esc(x.name || x.u)}</td><td>${esc(x.u)}</td><td>${esc(x.role)}</td><td style="text-align:left;max-width:260px;white-space:normal">${sa ? "All menus + User Management" : esc((x.menus || []).map((k) => (MN.find((m) => m[0] == k) || [0, k])[1]).join(", ") || "None")}</td><td><span class="fb ${x.off ? "no" : "ok"}">${x.off ? "Disabled" : "Active"}</span>${x.must ? '<br><small class="lic">Must change password</small>' : ""}</td><td style="white-space:nowrap">${sa ? (me ? "You" : "—") : `<button class="del" data-ue="${esc(x.u)}">Edit</button> <button class="del" data-ur="${esc(x.u)}">Reset password</button> <button class="del" data-ut="${esc(x.u)}">${x.off ? "Enable" : "Disable"}</button> <button class="del" data-ud="${esc(x.u)}" style="color:#E04B33">Delete</button>`}</td></tr>`;
            },
          ).join("")}</table>`;
      }
      $("uxr").onchange = () => {
        if (!uxE) uxChecks(PRE[$("uxr").value]);
      };
      $("uxc").onclick = uxClear;
      $("uxs").onclick = async () => {
        if (!isSA()) return;
        const u = $("uxu").value.trim(),
          pw = $("uxp").value,
          nm = $("uxn").value.trim(),
          menus = [...document.querySelectorAll("#uxm input:checked")].map(
            (c) => c.dataset.mk,
          );
        if (uxE) {
          const x = USERS.find((a) => a.u == uxE);
          if (!x || x.role == "Super Admin") return;
          x.name = nm;
          x.role = $("uxr").value;
          x.menus = menus;
          svU();
          uxClear();
          usr();
          return;
        }
        if (!/^[A-Za-z0-9._-]{3,30}$/.test(u)) {
          $("uxe").textContent =
            "Username must be 3 to 30 characters: letters, numbers, dot, dash or underscore.";
          return;
        }
        if (USERS.some((a) => a.u.toLowerCase() == u.toLowerCase())) {
          $("uxe").textContent = "That username is already taken.";
          return;
        }
        if (pw.length < 6) {
          $("uxe").textContent =
            "The temporary password must be at least 6 characters.";
          return;
        }
        const salt = Math.random().toString(36).slice(2, 10),
          t = salt + ":" + pw;
        USERS.push({
          u,
          name: nm,
          role: $("uxr").value,
          salt,
          fh: fbh(t),
          hash: hasSub() ? await sha(t) : "",
          menus,
          off: false,
          must: true,
          created: new Date().toISOString(),
        });
        svU();
        uxClear();
        usr();
      };
      $("uxl").onclick = (e) => {
        if (!isSA()) return;
        const b = e.target.closest("[data-ue],[data-ur],[data-ut],[data-ud]");
        if (!b) return;
        const k = b.dataset.ue || b.dataset.ur || b.dataset.ut || b.dataset.ud,
          x = USERS.find((a) => a.u == k);
        if (
          !x ||
          x.role == "Super Admin" ||
          (CUR && x.u == CUR.u && !b.dataset.ur)
        )
          return;
        if (b.dataset.ue) {
          uxE = k;
          $("uxh").textContent = "Edit user · " + k;
          $("uxs").textContent = "Save changes";
          $("uxc").style.display = "";
          $("uxn").value = x.name || "";
          $("uxu").value = x.u;
          $("uxu").disabled = true;
          $("uxp").value = "";
          $("uxp").disabled = true;
          $("uxpl").textContent = "Password (use Reset password to change)";
          $("uxr").value = x.role;
          uxChecks(x.menus || []);
          $("uxe").textContent = "";
          window.scrollTo(0, 0);
        } else if (b.dataset.ur) {
          rsU = k;
          $("rsh").textContent = "Reset password · " + k;
          $("rsp").value = "";
          $("rse").textContent = "";
          $("rsmod").style.display = "block";
        } else if (b.dataset.ut) {
          x.off = !x.off;
          svU();
          usr();
        } else if (b.dataset.ud)
          ask(
            "Delete user " + k + "? They will no longer be able to sign in.",
            () => {
              USERS = USERS.filter((a) => a.u != k);
              svU();
              usr();
            },
          );
      };
      let rsU = null;
      $("rsx").onclick = () => ($("rsmod").style.display = "none");
      $("rsb").onclick = async () => {
        if (!isSA()) return;
        const x = USERS.find((a) => a.u == rsU),
          pw = $("rsp").value;
        if (!x || x.role == "Super Admin") return;
        if (pw.length < 6) {
          $("rse").textContent = "The password must be at least 6 characters.";
          return;
        }
        const salt = Math.random().toString(36).slice(2, 10),
          t = salt + ":" + pw;
        x.salt = salt;
        x.fh = fbh(t);
        x.hash = hasSub() ? await sha(t) : "";
        x.must = true;
        svU();
        $("rsmod").style.display = "none";
        usr();
      };

      function ask(msg, yes, o) {
        o = o || {};
        $("cfmt").textContent = o.title || "Delete?";
        $("cfmm").textContent = msg;
        $("cfmy").textContent = o.ok || "Delete";
        CFM = yes;
        $("cfm").style.display = "flex";
        $("cfmn").focus();
      }
      const cfmClose = () => {
        CFM = null;
        $("cfm").style.display = "none";
      };
      $("cfmy").onclick = () => {
        const f = CFM;
        cfmClose();
        if (f) f();
      };
      $("cfmn").onclick = cfmClose;
      $("cfm").onclick = (e) => {
        if (e.target == $("cfm")) cfmClose();
      };
      document.addEventListener("keydown", (e) => {
        if (e.key == "Escape" && $("cfm").style.display == "flex") cfmClose();
      });
    