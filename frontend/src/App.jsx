import { useState } from 'react';

function App() {
  const [baseRate, setBaseRate] = useState(500);
  const [ncbPercentage, setNcbPercentage] = useState(20);
  const [vehicleMultiplier, setVehicleMultiplier] = useState(1.25);
  const [vehicleYear, setVehicleYear] = useState(2024);
  const [vehicleMake, setVehicleMake] = useState('Tesla');
  const [vehicleModel, setVehicleModel] = useState('Model S');
  const [calculatedPremium, setCalculatedPremium] = useState(450.0);

  const handleCalculatePremium = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/v1/calculate-premium', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        base_rate: baseRate,
        ncb_percentage: ncbPercentage / 100,
        vehicle_multiplier: vehicleMultiplier,
      }),
    });
    const data = await response.json();
    setCalculatedPremium(data.calculated_premium);
  };

  return (
    <>
    <div className='bg-surface font-body text-on-surface antialiased'>
      <nav className='flex justify-between items-center px-8 h-16 w-full fixed z-50 bg-slate-50 dark:bg-slate-900 font-manrope tracking-tight'>
        <div className='flex items-center gap-8'>
          <span className='text-xl font-bold text-blue-900 dark:text-white'>Sovereign Guardian</span>
          <div className='hidden md:flex gap-6'>
            <a className='text-blue-900 dark:text-blue-100 font-semibold border-b-2 border-blue-900 transition-colors' href='#'>Dashboard</a>
            <a className='text-slate-500 dark:text-slate-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors' href='#'>Reports</a>
            <a className='text-slate-500 dark:text-slate-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors' href='#'>Analytics</a>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <div className='relative hidden lg:block'>
            <span className='material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant'>search</span>
            <input className='pl-10 pr-4 py-2 bg-surface-container border-none rounded-xl focus:ring-2 focus:ring-primary w-64' placeholder='Search accounts...' type='text'/>
          </div>
          <button className='text-on-surface-variant hover:text-primary transition-colors'>
            <span className='material-symbols-outlined' data-icon='notifications'>notifications</span>
          </button>
          <button className='text-on-surface-variant hover:text-primary transition-colors'>
            <span className='material-symbols-outlined' data-icon='help'>help</span>
          </button>
          <img alt='User profile' className='w-8 h-8 rounded-full border border-outline-variant' data-alt='professional headshot of a corporate executive in a dark suit against a neutral studio background' src='https://lh3.googleusercontent.com/aida-public/AB6AXuCylDpnLgrVLkBnJezhEUvUQ3AvbNf_UqY36yOHYwqcnURif1blt6IMoA9_lcuTFXEk6sGARNAQxI7rVNlq8vZAsQi4GjIGoUU_DURc-qt1_l90XHdd9aFm77OXvmFF9OvLmDagTzrZEBh-hsxcNJqKt4JOKSb9i0iyK01uotnomKXdmwpmP164C1HIlZu5Tq6zd0rs9Rtu8nQ7xpeJ3rAPgnx5K-hIpKIo1jzC00NLpgdi67cAGzKpsL9aegnQHznXiPhBLfsGSS4'/>
        </div>
      </nav>
      <aside className='fixed left-0 top-16 h-[calc(100vh-64px)] flex flex-col p-4 z-40 bg-slate-100 dark:bg-slate-950 font-inter text-sm w-64'>
        <div className='mb-8 px-2'>
          <h2 className='font-manrope font-black text-blue-900 dark:text-white text-lg'>Guardian Portal</h2>
          <p className='text-on-surface-variant text-xs font-medium uppercase tracking-widest'>Premium Tier</p>
        </div>
        <div className='flex-1 space-y-2'>
          <a className='flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 text-blue-900 dark:text-white font-bold rounded-lg transition-all duration-300 shadow-sm' href='#'>
            <span className='material-symbols-outlined' data-icon='calculate'>calculate</span>
            <span>Calculators</span>
          </a>
          <a className='flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-300 rounded-lg' href='#'>
            <span className='material-symbols-outlined' data-icon='shield'>shield</span>
            <span>Policies</span>
          </a>
          <a className='flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-300 rounded-lg' href='#'>
            <span className='material-symbols-outlined' data-icon='description'>description</span>
            <span>Claims</span>
          </a>
        </div>
        <div className='mt-auto space-y-2 pt-4 border-t border-outline-variant/10'>
          <a className='flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-300 rounded-lg' href='#'>
            <span className='material-symbols-outlined' data-icon='settings'>settings</span>
            <span>Settings</span>
          </a>
          <a className='flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-300 rounded-lg' href='#'>
            <span className='material-symbols-outlined' data-icon='contact_support'>contact_support</span>
            <span>Support</span>
          </a>
        </div>
      </aside>
      <main className='ml-64 pt-24 px-8 pb-12 min-h-screen'>
        <header className='mb-10'>
          <h1 className='text-3xl font-headline font-extrabold text-primary tracking-tight'>Actuarial Risk Assessment</h1>
          <p className='text-on-surface-variant mt-1'>Configure vehicle parameters to generate an instant premium quotation.</p>
        </header>
        <div className='grid grid-cols-12 gap-8'>
          <section className='col-span-12 lg:col-span-7 space-y-8'>
            <div className='bg-surface-container-lowest rounded-xl p-8 shadow-[0_20px_40px_rgba(0,27,68,0.04)]'>
              <div className='flex items-center gap-3 mb-8'>
                <div className='w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary'>
                  <span className='material-symbols-outlined' data-icon='settings_input_component'>settings_input_component</span>
                </div>
                <h2 className='text-xl font-headline font-bold text-on-surface'>Premium Calculator</h2>
              </div>
              <form className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6' onSubmit={handleCalculatePremium}>
                <div className='col-span-1'>
                  <label className='block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2'>Base Rate ($)</label>
                  <input className='w-full px-4 py-3 bg-surface-container border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface' placeholder='0.00' type='number' value={baseRate} onChange={(e) => setBaseRate(e.target.value)} />
                </div>
                <div className='col-span-1'>
                  <label className='block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2'>NCB Percentage (%)</label>
                  <input className='w-full px-4 py-3 bg-surface-container border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface' placeholder='20' type='number' value={ncbPercentage} onChange={(e) => setNcbPercentage(e.target.value)} />
                </div>
                <div className='col-span-1'>
                  <label className='block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2'>Vehicle Multiplier (x)</label>
                  <input className='w-full px-4 py-3 bg-surface-container border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface' placeholder='1.25' type='text' value={vehicleMultiplier} onChange={(e) => setVehicleMultiplier(e.target.value)} />
                </div>
                <div className='col-span-1'>
                  <label className='block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2'>Vehicle Year</label>
                  <select className='w-full px-4 py-3 bg-surface-container border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface appearance-none' value={vehicleYear} onChange={(e) => setVehicleYear(e.target.value)}>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                    <option>2021</option>
                  </select>
                </div>
                <div className='col-span-1'>
                  <label className='block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2'>Vehicle Make</label>
                  <input className='w-full px-4 py-3 bg-surface-container border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface' placeholder='e.g. Tesla' type='text' value={vehicleMake} onChange={(e) => setVehicleMake(e.target.value)} />
                </div>
                <div className='col-span-1'>
                  <label className='block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2'>Vehicle Model</label>
                  <input className='w-full px-4 py-3 bg-surface-container border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface' placeholder='e.g. Model S' type='text' value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} />
                </div>
                <div className='col-span-1 md:col-span-2 pt-4'>
                  <button className='w-full premium-gradient text-white py-4 rounded-xl font-headline font-bold text-sm uppercase tracking-widest shadow-lg hover:opacity-90 transition-all transform active:scale-[0.98]' type='submit'>
                                      Calculate Premium
                                  </button>
                </div>
              </form>
            </div>
          </section>
          <aside className='col-span-12 lg:col-span-5 space-y-8'>
            <div className='premium-gradient rounded-xl p-8 text-white relative overflow-hidden'>
              <div className='relative z-10'>
                <p className='text-primary-fixed-dim text-xs font-bold uppercase tracking-widest mb-2'>Calculated Premium</p>
                <h3 className='text-6xl font-headline font-extrabold tracking-tighter'>${calculatedPremium.toFixed(2)}</h3>
                <div className='mt-6 inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-medium backdrop-blur-sm'>
                  <span className='material-symbols-outlined text-[14px]' data-icon='verified' style={{fontVariationSettings: '\'FILL\' 1'}}>verified</span>
                                      Guaranteed Quote
                                  </div>
              </div>
              <div className='absolute -right-8 -bottom-8 w-48 h-48 bg-white/5 rounded-full blur-3xl'></div>
            </div>
            <div className='bg-surface-container-low rounded-xl overflow-hidden shadow-sm'>
              <div className='bg-surface-container-highest px-8 py-4 border-b border-outline-variant/10'>
                <h2 className='text-sm font-headline font-bold text-primary flex items-center gap-2'>
                  <span className='material-symbols-outlined text-[18px]' data-icon='description'>description</span>
                                      Policy Record
                                  </h2>
              </div>
              <div className='p-8 space-y-6'>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <p className='text-[10px] font-bold text-on-surface-variant uppercase tracking-widest'>Policy Number</p>
                    <p className='text-sm font-semibold text-primary mt-1'>SG-88902-2024</p>
                  </div>
                  <div>
                    <p className='text-[10px] font-bold text-on-surface-variant uppercase tracking-widest'>Customer ID</p>
                    <p className='text-sm font-semibold text-primary mt-1'>CUST-TX-4491</p>
                  </div>
                </div>
                <div className='py-4 border-y border-outline-variant/10'>
                  <p className='text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3'>Vehicle details</p>
                  <div className='flex items-center gap-4'>
                    <div className='w-16 h-12 bg-white rounded-lg flex items-center justify-center text-on-surface-variant'>
                      <span className='material-symbols-outlined text-3xl' data-icon='directions_car'>directions_car</span>
                    </div>
                    <div>
                      <h4 className='text-base font-bold text-on-surface leading-tight'>2024 Tesla Model S</h4>
                      <div className='flex items-center gap-2 mt-1'>
                        <span className='px-2 py-0.5 bg-tertiary/10 text-on-tertiary-container text-[10px] font-bold rounded-full uppercase'>Insured</span>
                        <span className='text-[11px] text-on-surface-variant'>EV Class Tier 1</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex justify-between items-end'>
                  <div>
                    <p className='text-[10px] font-bold text-on-surface-variant uppercase tracking-widest'>Net Valuation</p>
                    <p className='text-xl font-headline font-extrabold text-primary'>${calculatedPremium.toFixed(2)} <span className='text-xs font-normal text-on-surface-variant'>/ yr</span></p>
                  </div>
                  <button className='flex items-center gap-2 text-primary font-bold text-xs hover:underline'>
                                      Download PDF
                                      <span className='material-symbols-outlined text-[16px]' data-icon='download'>download</span>
                  </button>
                </div>
              </div>
            </div>
            <div className='bg-surface-container-lowest rounded-xl p-6 border border-primary-container/10 flex items-start gap-4'>
              <div className='w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container'>
                <span className='material-symbols-outlined' data-icon='support_agent'>support_agent</span>
              </div>
              <div>
                <h4 className='text-sm font-bold text-on-surface'>Need help with risk factors?</h4>
                <p className='text-xs text-on-surface-variant mt-1'>Our underwriters are available for complex vehicle assessments.</p>
                <a className='text-xs text-primary font-bold mt-2 inline-block hover:underline' href='#'>Speak with an agent →</a>
              </div>
            </div>
          </aside>
        </div>
        <section className='mt-12'>
          <h3 className='text-lg font-headline font-bold text-primary mb-6'>Recent Quotations</h3>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div className='bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-tertiary'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-[10px] font-bold text-on-surface-variant uppercase tracking-widest'>Saved 2h ago</span>
                <span className='material-symbols-outlined text-tertiary-container text-[20px]' data-icon='check_circle' style={{fontVariationSettings: '\'FILL\' 1'}}>check_circle</span>
              </div>
              <p className='text-sm font-bold text-on-surface'>Porsche Taycan 4S</p>
              <p className='text-2xl font-headline font-extrabold text-primary mt-1'>$1,240.00</p>
            </div>
            <div className='bg-surface-container p-6 rounded-xl opacity-80'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-[10px] font-bold text-on-surface-variant uppercase tracking-widest'>Saved Yesterday</span>
                <span className='material-symbols-outlined text-outline text-[20px]' data-icon='history'>history</span>
              </div>
              <p className='text-sm font-bold text-on-surface'>Rivian R1S</p>
              <p className='text-2xl font-headline font-extrabold text-primary mt-1'>$890.50</p>
            </div>
            <div className='border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center p-6 text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer'>
              <span className='material-symbols-outlined mb-2' data-icon='add_circle'>add_circle</span>
              <span className='text-xs font-bold uppercase tracking-widest'>New Assessment</span>
            </div>
          </div>
        </section>
      </main>
      <button className='fixed bottom-8 right-8 premium-gradient w-14 h-14 rounded-full text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50'>
        <span className='material-symbols-outlined' data-icon='add' style={{fontVariationSettings: '\'wght\' 600'}}>add</span>
      </button>
      </div>
    </>
  );
}

export default App;
