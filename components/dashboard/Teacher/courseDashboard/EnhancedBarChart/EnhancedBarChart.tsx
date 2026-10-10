'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SelectDemo } from './SelectDemo';
import { useEffect, useState } from 'react';
import { getLessonAttempts } from '@/actions/teacher/course/get-lesson-attempts';


interface EnhancedBarChartPropsType{
  data:{

    sectionId:string
    title:string
    StudentProgresses:{
      attempts:number
    }[]
    
    order:number

  }[]
}
const EnhancedBarChart = ({ data }:EnhancedBarChartPropsType) => {
  const [selectedLessonId, setSelectedLessonId] = useState("");
  // اجعل الحالة الافتراضية مصفوفة فارغة لتجنب خطأ الـ slice
  const [chartData, setChartData] = useState([{}]);
  const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
    const fetchData = async () => {
      if (!selectedLessonId) return;
      
      setIsLoading(true);
      try {
        const result = await getLessonAttempts(selectedLessonId);
        
        // --- التعديل الجوهري هون ---
        // منحول الداتا لشكل بيفهمه الـ Chart
        const formattedData = result?.lessons?.map(lesson => {
          // منجمع كل الـ attempts الموجودة بـ StudentProgress لهاد الدرس
          const totalAttempts = lesson.StudentProgresses.reduce((sum, p) => sum + (p.attempts || 0), 0);
          
          return {
            ...lesson,
            // منخلق حقل جديد اسمه attempts عشان الـ Bar يقدر يقرأه
            attempts: totalAttempts 
          };
        }) || [];

        setChartData(formattedData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setChartData([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedLessonId]);
  return (
    <div className="h-100 m-10  p-4 rounded-xl border  shadow-sm">
      <div className='flex justify-between mb-4'>
        <h3 className="text-lg font-semibold ">Lesson Statistics</h3>
        <SelectDemo data={data} onSelect={setSelectedLessonId} />
      </div>

      <ResponsiveContainer width="100%" height="100%">
        {/* نمرر chartData مباشرة لأننا ضمنا أنها مصفوفة في الـ useState */}
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          
          <XAxis 
            dataKey="order" // غيرتها من id لـ title عشان تظهر الأسماء ع المحور
            axisLine={false} 
            tickLine={false} 
            interval={0} 
            textAnchor="end" 
            height={80} 
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            dy={10}
          />
          
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          
          <Tooltip 
            cursor={{ fill: '#f9fafb' }}
            labelFormatter={(label, payload) => {
    return ` ${payload[0]?.payload?.title || label}`;
  }}
  // 2. لتغيير اسم القيمة اللي بتظهر بجانب الرقم
  formatter={(value) => [value, "attempts:"]}
            contentStyle={{ 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
            }}
          />
          
          <Bar 
            dataKey="attempts" 
            radius={[6, 6, 0, 0]} 
            barSize={32}
          >
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill= '#4f46e5' // عدلت الرقم ليكون منطقي للفحص
                className="transition-all duration-300 hover:opacity-80"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EnhancedBarChart;