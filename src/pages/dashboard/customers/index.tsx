import { Avatar } from "../../../components/atoms/Avatar";
import { Icon } from "../../../components/atoms/Icon";

const CUSTOMERS = [
  {
    id: 1,
    name: "Marcos G. Santos",
    initials: "MS",
    cpfCnpj: "123.456.789-00",
    email: "marcos.santos@email.com",
    phone: "+55 11 98888-7777",
  },
  {
    id: 2,
    name: "Sarah O'Connor",
    initials: "SO",
    cpfCnpj: "456.789.123-11",
    email: "sarah.oc@outlook.com",
    phone: "+1 202-555-0143",
  },
  {
    id: 3,
    name: "Cloud Systems Inc.",
    initials: "CS",
    cpfCnpj: "12.345.678/0001-99",
    email: "billing@cloudsystems.com",
    phone: "+55 11 3344-5566",
  },
  {
    id: 4,
    name: "David Miller",
    initials: "DM",
    cpfCnpj: "987.654.321-22",
    email: "david.miller@tech.net",
    phone: "+1 415-555-2671",
  },
  {
    id: 5,
    name: "Retail Flow S.A.",
    initials: "RF",
    cpfCnpj: "88.777.666/0001-55",
    email: "contact@retailflow.sa",
    phone: "+55 21 2233-4455",
  },
];

export default function Customers() {
  return (
    <>
      <div className="space-y-4">
        {/* Search and Action Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative group flex-1 w-full">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
              search
            </span>
            <input
              className="w-full h-12 pl-12 pr-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 text-sm shadow-sm"
              placeholder="Search by name, email or document..."
              type="text"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 h-12 px-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <Icon name="filter_list" className="text-[20px]" />
              <span>Filters</span>
            </button>
            <button className="flex items-center justify-center gap-2 h-12 px-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <Icon name="download" className="text-[20px]" />
              <span>Export</span>
            </button>
            <button className="flex items-center justify-center gap-2 h-12 px-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <Icon name="add" className="text-[20px]" />
              <span>Novo Cliente</span>
            </button>
          </div>
        </div>

        {/* Data Table Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead className="bg-[#fbfcff] dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Name
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    CPF/CNPJ
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Email
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Phone
                  </th>

                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {CUSTOMERS.map((customer) => (
                  <tr
                    key={customer.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <Avatar
                          initials={customer.initials}
                          className="bg-primary/10 text-primary border border-primary/20"
                        />
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {customer.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
                      {customer.cpfCnpj}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
                      {customer.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
                      {customer.phone}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                          <Icon name="edit" className="text-[20px]" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                          <Icon name="delete" className="text-[20px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-sm text-slate-500 font-medium">
              Showing 5 of 1,240 customers
            </span>
            <div className="flex items-center gap-2">
              <button className="h-9 px-4 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                Previous
              </button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-bold shadow-md shadow-primary/20">
                1
              </button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent text-slate-600 dark:text-slate-400 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                2
              </button>
              <span className="text-slate-400 px-1">...</span>
              <button className="h-9 px-4 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
