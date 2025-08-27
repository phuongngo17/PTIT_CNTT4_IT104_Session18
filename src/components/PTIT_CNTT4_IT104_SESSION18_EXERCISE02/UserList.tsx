import React, { useMemo } from 'react'

export default function UserList() {
  const user = [
    {
      id: 1,
      name: "Nguyên",
      age: 19
    },
    {
      id: 2,
      name: "Trang",
      age: 17
    },
    {
      id: 3,
      name: "Khánh",
      age: 16
    },
    {
      id: 4,
      name: "Đức",
      age: 24
    }
  ];
  const useList = useMemo(() => {
    return user.filter(users => users.age > 18);
  }, [user]);
  return (
    <div>
      <h3>danh sách người dùng trên 18 tuổi</h3>
      <ul>
        {useList.map(users => (
          <li key={users.id}>{users.name} ({users.age} tuổi)</li>
        ))}
      </ul>
    </div>
  )
}
