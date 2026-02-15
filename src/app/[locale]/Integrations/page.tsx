import React from "react";

const Integrations = () => {
  return (
    <>
      <div className="p-8">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                مرحباً بك في سفريات الأفق
              </h1>
              <p className="text-slate-500 mt-1">نظرة عامة على أداء وكالتك اليوم</p>
            </div>
            <button className="btn-coral flex items-center gap-2">
         
              حجز جديد
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="stat-card animate-fade-in stagger-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-500 text-sm mb-1">إجمالي الرحلات</p>
                  <p className="text-2xl font-bold text-slate-800">10</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center shadow-lg">
                
                </div>
              </div>
            </div>
            <div className="stat-card animate-fade-in stagger-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-500 text-sm mb-1">الحجوزات المعلقة</p>
                  <p className="text-2xl font-bold text-slate-800">15</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
               
                </div>
              </div>
            </div>
            <div className="stat-card animate-fade-in stagger-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-500 text-sm mb-1">إيرادات الشهر</p>
                  <p className="text-2xl font-bold text-slate-800">0 ج.م</p>
                </div>

              </div>
            </div>
            <div className="stat-card animate-fade-in stagger-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-500 text-sm mb-1">صافي الأرباح</p>
                  <p className="text-2xl font-bold text-slate-800">325,650 ج.م</p>
                </div>
           
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card-travel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">
                  الرحلات القادمة
                </h2>
                <button className="text-sky-500 hover:text-sky-600 font-medium text-sm flex items-center gap-1">
                  عرض الكل
              
                </button>
              </div>
              <div className="space-y-4">
                <div className="text-center py-8 text-slate-500">
             
                  <p>لا توجد رحلات قادمة</p>
                </div>
              </div>
            </div>
            <div className="card-travel rounded-3xl p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-6">
                الوجهات الأكثر طلباً
              </h2>
              <div className="space-y-4">
                <div className="animate-fade-in stagger-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700">الغردقة</span>
                    <span className="text-sm text-slate-500">32 حجز</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-sky-400 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: "100%" }}
                    ></div>
                  </div>
                </div>
                <div className="animate-fade-in stagger-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700">الأقصر</span>
                    <span className="text-sm text-slate-500">28 حجز</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-sky-400 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: "87.5%" }}
                    ></div>
                  </div>
                </div>
                <div className="animate-fade-in stagger-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700">مراكش</span>
                    <span className="text-sm text-slate-500">24 حجز</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-sky-400 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
                <div className="animate-fade-in stagger-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700">إسطنبول</span>
                    <span className="text-sm text-slate-500">22 حجز</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-sky-400 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: "68.75%" }}
                    ></div>
                  </div>
                </div>
                <div className="animate-fade-in stagger-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700">كوالالمبور</span>
                    <span className="text-sm text-slate-500">18 حجز</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-sky-400 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: "56.25%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-travel rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">أحدث الحجوزات</h2>
              <button className="text-sky-500 hover:text-sky-600 font-medium text-sm flex items-center gap-1">
                عرض الكل
           
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="table-header">
                    <th className="text-start p-4 rounded-r-xl font-semibold text-slate-600">
                      العميل
                    </th>
                    <th className="text-start p-4 font-semibold text-slate-600">
                      الرحلة
                    </th>
                    <th className="text-start p-4 font-semibold text-slate-600">
                      التاريخ
                    </th>
                    <th className="text-start p-4 font-semibold text-slate-600">
                      المبلغ
                    </th>
                    <th className="text-start p-4 font-semibold text-slate-600">
                      الدفع
                    </th>
                    <th className="text-start p-4 rounded-l-xl font-semibold text-slate-600">
                      الحالة
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors animate-fade-in stagger-1">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                          ش
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            شيماء أحمد علي
                          </p>
                          <p className="text-xs text-slate-500">01010000023</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-700">رحلة الأقصر وأسوان</td>
                    <td className="p-4 text-slate-500">2025-02-24</td>
                    <td className="p-4 font-semibold text-slate-800">4,500 ج.م</td>
                    <td className="p-4">
                      <span className="status-badge status-pending">معلق</span>
                    </td>
                    <td className="p-4">
                      <span className="status-badge status-pending">معلق</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors animate-fade-in stagger-2">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                          إ
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            إيمان سعيد حسن
                          </p>
                          <p className="text-xs text-slate-500">01010000021</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-700">رحلة دبي الفاخرة</td>
                    <td className="p-4 text-slate-500">2025-02-22</td>
                    <td className="p-4 font-semibold text-slate-800">17,000 ج.م</td>
                    <td className="p-4">
                      <span className="status-badge status-partial">جزئي</span>
                    </td>
                    <td className="p-4">
                      <span className="status-badge status-cancelled">ملغي</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors animate-fade-in stagger-3">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                          س
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            سمر أحمد محمود
                          </p>
                          <p className="text-xs text-slate-500">01010000019</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-700">رحلة اليونان الكلاسيكية</td>
                    <td className="p-4 text-slate-500">2025-02-20</td>
                    <td className="p-4 font-semibold text-slate-800">9,000 ج.م</td>
                    <td className="p-4">
                      <span className="status-badge status-pending">معلق</span>
                    </td>
                    <td className="p-4">
                      <span className="status-badge status-pending">معلق</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors animate-fade-in stagger-4">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                          ر
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            رانيا محمد سعيد
                          </p>
                          <p className="text-xs text-slate-500">01010000017</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-700">رحلة ماليزيا الاستوائية</td>
                    <td className="p-4 text-slate-500">2025-02-18</td>
                    <td className="p-4 font-semibold text-slate-800">7,500 ج.م</td>
                    <td className="p-4">
                      <span className="status-badge status-partial">جزئي</span>
                    </td>
                    <td className="p-4">
                      <span className="status-badge status-pending">معلق</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors animate-fade-in stagger-5">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                          ل
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            لمياء علي إبراهيم
                          </p>
                          <p className="text-xs text-slate-500">01010000015</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-700">رحلة الغردقة العائلية</td>
                    <td className="p-4 text-slate-500">2025-02-16</td>
                    <td className="p-4 font-semibold text-slate-800">7,000 ج.م</td>
                    <td className="p-4">
                      <span className="status-badge status-pending">معلق</span>
                    </td>
                    <td className="p-4">
                      <span className="status-badge status-confirmed">مؤكد</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Integrations;
