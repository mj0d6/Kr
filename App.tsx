
import React, { useState, useEffect, useMemo } from 'react';
import { Customer, CollectionStatus } from './types';
import Dashboard from './components/Dashboard';
import CustomerTable from './components/CustomerTable';
import StatsCards from './components/StatsCards';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MessageTemplateEditor from './components/MessageTemplateEditor';
import ImportModal from './components/ImportModal';

const INITIAL_MESSAGE_TEMPLATE = `السلام عليكم ورحمة الله
الأخ: {customerName}
تحية طيبة وبعد،،
معاك {collectorName} من إدارة تحصيل الأفراد بالبنك الأهلي السعودي.
تواصلي معاك بخصوص منتج {product} بمبلغ {amount} ريال.
أفيدك بأن البنك قدم لك عرض تسوية بمبلغ {settlementAmount} ريال.
في حال رغبتك بالاستفادة، أنا هنا لخدمتك.`;

const App: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [messageTemplate, setMessageTemplate] = useState(INITIAL_MESSAGE_TEMPLATE);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'customers' | 'reports'>('dashboard');
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isMessageEditorOpen, setIsMessageEditorOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // تهيئة البيانات الشخصية فقط
  useEffect(() => {
    const mockData: Customer[] = Array.from({ length: 25 }).map((_, i) => {
      const amount = Math.floor(Math.random() * 300000) + 15000;
      const discountRate = 25;
      const settlementAmount = amount * (1 - discountRate / 100);
      
      return {
        id: `MY-CUST-${1000 + i}`,
        accountNumber: `16000${Math.floor(Math.random() * 100000000)}`,
        amount: amount,
        fixation: 'NEW',
        status: CollectionStatus.NO_ANSWER,
        name: `مديونية عميل ${i + 1}`,
        idNumber: `10${Math.floor(Math.random() * 100000000)}`,
        mobile: '9665' + Math.floor(10000000 + Math.random() * 90000000),
        collectorName: 'أنا', // تعبير عن الخصوصية
        supervisorName: 'فهد القحطاني',
        product: ['CC', 'AL', 'PF'][Math.floor(Math.random() * 3)] as any,
        debtAge: `${Math.floor(Math.random() * 3) + 1} سنوات`,
        businessEvaluation: 'No',
        freezeDate: '2023-10-01',
        ageOver60: 'No',
        salaryClient: 'Yes',
        isDeceased: 'No',
        unarchivedBond: 'No',
        caseNumber: `CASE-${2024}-${i}`,
        executiveReferenceNumber: `EXEC-${Math.floor(Math.random() * 100000)}`,
        courtName: 'محكمة التنفيذ',
        sabilOrderNumber: `SBL-${Math.floor(Math.random() * 99999)}`,
        orderNotes: '-',
        discountRate: discountRate,
        settlementAmount: settlementAmount,
        paymentAmount: 0
      };
    });
    
    setCustomers(mockData);
  }, []);

  const filteredCustomers = useMemo(() => {
    return customers.filter(c => 
      c.name.includes(searchTerm) || 
      c.accountNumber.includes(searchTerm) || 
      c.idNumber.includes(searchTerm)
    );
  }, [customers, searchTerm]);

  const handleUpdateField = (id: string, field: keyof Customer, value: any) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleImport = (newCustomers: any[]) => {
    setCustomers(prev => [...newCustomers, ...prev]);
    setIsImportModalOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden" dir="rtl">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          onImportClick={() => setIsImportModalOpen(true)}
          onTemplateClick={() => setIsMessageEditorOpen(true)}
        />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <StatsCards customers={customers} />
              <Dashboard 
                customers={customers} 
                onUpdateField={handleUpdateField} 
                messageTemplate={messageTemplate} 
              />
            </div>
          )}
          
          {activeTab === 'customers' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <CustomerTable 
                customers={filteredCustomers} 
                onUpdateField={handleUpdateField}
                messageTemplate={messageTemplate}
              />
            </div>
          )}

          {activeTab === 'reports' && (
             <div className="p-12 text-center text-slate-400">
               <div className="text-7xl mb-6 opacity-20">📈</div>
               <h2 className="text-xl font-black text-slate-800 mb-2">تقارير إنجاز المحفظة</h2>
               <p className="text-sm font-bold">هذا القسم مخصص لتحليل عائداتك الشخصية من المحفظة.</p>
             </div>
          )}
        </div>
      </main>

      <ImportModal 
        isOpen={isImportModalOpen} 
        onClose={() => setIsImportModalOpen(false)} 
        onImport={handleImport} 
      />

      <MessageTemplateEditor
        isOpen={isMessageEditorOpen}
        onClose={() => setIsMessageEditorOpen(false)}
        template={messageTemplate}
        onSave={setMessageTemplate}
      />
    </div>
  );
};

export default App;
