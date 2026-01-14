
export const FEATURED_CARS = [
  {
    id: '1',
    name: '保时捷 911 GT3',
    subtitle: '极致性能表现',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDn-Y-CnC3f-MoKy-cHdEVrliKhRPK4Hxc0TplpkBv0G7r0dF-9rUG_XBjMMxUNbd_sBjstxiSsT_MLc4m8Vj1Ie0nHNBWdVo78i5lOsBgsyaT9tbJ2Y8ENdC9RwT7QLv4iezwq51gNtllupSbEx3U5u19hCaiVNBhJlvOwvWOtHLidI7k8DfjruIepm21wsD3z7KDLkToO_8bSTCNlSHP2e3AqKMbqb5mWDDpuumJc1BEgQLqAR76Io7YSfxh8FwRhOc4iRVm4xOs-'
  },
  {
    id: '2',
    name: '兰博基尼 Revuelto',
    subtitle: '未来新纪元',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4RZo_fHCjwA326GHFqN41Lpo2yeTBzpmHGMV3NVq1vD5e8Jb3M34gToMb_RhON_zMI7v0UiJS-eKHiCDHW5qveqfrNYcKb9A483CUUa_nJpXE2TTvzY7e4dqnApj6wZI35dlweZtQnM2BgfCC_AQtD9rwdparDbMsO3bQ1JY7ZAupmqvsxxfYCofG8R3ukyPA76na8kH84q5EH-iFOIu90kINX6gyKBpRtdkjtRIY5ocfbJCpyhFoCS64GFtT0JkmDMNlrS-7nlt1'
  },
  {
    id: '3',
    name: '法拉利 SF90',
    subtitle: '混动新标杆',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfW1-hRpx_WnopI_Jr3NeIDJLIi3GuznocEfjcZGBQLr64LzPXjoXuFYpdLNpbMoxbj4YyiPsi80w92aHFHs_det3G0NodaErKZaf0VRGj3VsPB7nKwgc1KzD_9Q87TUg6pJ8vY76jP7NP9dH10bfOsP5ccMjQxBRTyMuuouWubgOiNJiD97idU_ypWmDYk7_xjgmZNP2pvLZrb45F25NA3UE4OOrpxjZ_zXxX1nUFcqi4r-1mXAAO081DZ0uxyF6EuD5hDiUBgb-8'
  }
];

export const INITIAL_RECOGNITIONS = [
  {
    id: 'rec1',
    brand: '奥迪',
    model: 'RS e-tron GT',
    year: '2023',
    description: 'Audi’s high-performance electric flagship.',
    timestamp: Date.now() - 7200000,
    location: '旧金山',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6XXyVOZNC4YUGoZQP9MGvaTVy_anFuPQZdht3gZvYOYUoPjOg7pLGnqiUzGRV7HVUtZt17Og17rRizmsC7hdZ-y6L-fgvm4FRFbVqkokuvn6WGnCNxXzyFjmZ7P9Thb62RV4cH0beOKirM7D3avydj51otnxio8mHImtfoXyPWKEudh1UPAevMvMuDhtw62I8RJUU1uRJ1jpuHiua_sbfbXFNpJDbgEcRePT_hFV1bKPH91jYEJA6YPu_xFjXqFQcObbAEQ7TdaiE',
    specs: { acceleration: '3.3s', topSpeed: '250km/h', engine: 'Dual Electric', power: '637hp' }
  },
  {
    id: 'rec2',
    brand: '宝马',
    model: 'M4 Competition',
    year: '2022',
    description: 'The definitive sports coupe from BMW M division.',
    timestamp: Date.now() - 86400000,
    location: '洛杉矶',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRgzXtwzk8FiRtDf4ESmsJLQIgdHq2MnLcf2_Rytx5bbuTDbRBu_grEjN78nxag-CxVF7VhACJRgGdGefE9Y1_8NnZJc6d8ftDmMm8q-IWpQM76pvfu934xNxyDdzIdl5RqM99ZZavTWMIHwvqTGEwCBSISF_UTCv7txjrKjjE2QT2R66qjR3ZEicc5dyg0gJpbfEkZ-iJUAlTFQXeaT3slxYjanjB4_hwKF_aTeMm3OQQdnoAZcx8MzHdb_HidoaV9FPFeYaifOnM',
    specs: { acceleration: '3.5s', topSpeed: '290km/h', engine: '3.0L L6 TT', power: '503hp' }
  },
  {
    id: 'rec3',
    brand: '特斯拉',
    model: 'Model S Plaid',
    year: '2024',
    description: 'The world\'s fastest accelerating production car.',
    timestamp: Date.now() - 259200000,
    location: '帕罗奥图',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCySoXa9Bf-DupgoBjGrcaNOJ7q2A3efTkUlEn1gKmoXyVCLTcQWDU6tFmOec7qeigXfM16ucjmwX29sXhdteiIqChCcxuU4hY5XAUc-LWQTcZ49XuJ-clojNseAn3cG6Dri0br_ijav8ztScAN7uhqQgjvtZklv7VG6OV0Dj9qKZLm8dwPceB6Y1s8eYDU9UXnZe-G5PJ8bPuu6dl9Qel27G0rUBgTOPQ-lT2ZZa7rolBNwzpcx3d15UtaJhv7KAV5ZgkWqwlu3fde',
    specs: { acceleration: '1.99s', topSpeed: '322km/h', engine: 'Tri-Motor', power: '1020hp' }
  }
];
