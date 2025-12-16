import { Link, useLocation } from 'react-router-dom';

function Sidebar({ isOpen }: { isOpen: boolean }) {
  const location = useLocation();

  const navItems = [
    { name: 'Role Management', path: '/roles' },
    { name: 'User Management', path: '/users' },
    { name: 'Task Management', path: '/tasks' },
  ];

  return (
    <div className={`fixed inset-y-0 left-0 transform bg-blue-400 flex flex-col h-full transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'}`}>
      
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        Access Panel
      </div>
      
      <nav className="flex-1 px-4 mt-6 space-y-2">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            to={item.path} 
            className={`flex items-center py-2 px-4 rounded-md transition duration-200 ${ 
              location.pathname === item.path
                ? 'bg-gray-700 text-white' 
                : 'text-black hover:bg-gray-700 hover:text-white'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;
