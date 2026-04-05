import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const InputForm = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState(initialData || {
    age: '',
    gender: 'female',
    bmi: '',
    familyHistory: 'none',
    sleepHours: '',
    activityLevel: 'moderate',
    bloodSugar: '',
    thyroidLevels: '',
    bloodPressure: '',
    skinThickness: '',
    insulin: '',
    pregnancies: '0'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const formGroups = [
    { label: 'Age', name: 'age', type: 'number', placeholder: 'e.g., 34' },
    { label: 'BMI (kg/m²)', name: 'bmi', type: 'number', step: '0.1', placeholder: 'e.g., 22.5' },
    { label: 'Blood Sugar (Glucose mg/dL)', name: 'bloodSugar', type: 'number', placeholder: 'e.g., 90' },
    { label: 'Blood Pressure (mmHg)', name: 'bloodPressure', type: 'number', placeholder: 'e.g., 72' },
    { label: 'Skin Thickness (mm)', name: 'skinThickness', type: 'number', placeholder: 'e.g., 20' },
    { label: 'Insulin (mu U/ml)', name: 'insulin', type: 'number', placeholder: 'e.g., 79' },
    { label: 'Thyroid Levels (TSH mIU/L)', name: 'thyroidLevels', type: 'number', step: '0.1', placeholder: 'e.g., 2.5' },
    { label: 'Sleep Hours', name: 'sleepHours', type: 'number', step: '0.5', placeholder: 'e.g., 7.5' },
  ];

  return (
    <div className="glass-panel max-w-4xl mx-auto p-6 md:p-10 animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-white">
          Patient Health Profile
        </h2>
        <p className="text-slate-400 mt-2">Enter your vital statistics and history to predict potential health risks.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formGroups.map((field) => (
            <div key={field.name} className="flex flex-col gap-2">
              <label htmlFor={field.name} className="text-sm font-medium text-slate-300">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                step={field.step}
                required
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="glass-input w-full"
              />
            </div>
          ))}

          <div className="flex flex-col gap-2">
            <label htmlFor="gender" className="text-sm font-medium text-slate-300">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="glass-input w-full appearance-none"
            >
              <option value="female" className="bg-slate-800">Female</option>
              <option value="male" className="bg-slate-800">Male</option>
              <option value="other" className="bg-slate-800">Other</option>
            </select>
          </div>

          {formData.gender === 'female' && (
            <div className="flex flex-col gap-2 animate-fade-in">
              <label htmlFor="pregnancies" className="text-sm font-medium text-slate-300">Number of Pregnancies</label>
              <input
                id="pregnancies"
                name="pregnancies"
                type="number"
                value={formData.pregnancies}
                onChange={handleChange}
                placeholder="e.g., 0"
                className="glass-input w-full"
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="activityLevel" className="text-sm font-medium text-slate-300">Activity Level</label>
            <select
              id="activityLevel"
              name="activityLevel"
              value={formData.activityLevel}
              onChange={handleChange}
              className="glass-input w-full appearance-none"
            >
              <option value="sedentary" className="bg-slate-800">Sedentary</option>
              <option value="light" className="bg-slate-800">Lightly Active</option>
              <option value="moderate" className="bg-slate-800">Moderately Active</option>
              <option value="active" className="bg-slate-800">Very Active</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="familyHistory" className="text-sm font-medium text-slate-300">Significant Family History</label>
            <select
              id="familyHistory"
              name="familyHistory"
              value={formData.familyHistory}
              onChange={handleChange}
              className="glass-input w-full appearance-none"
            >
              <option value="none" className="bg-slate-800">None</option>
              <option value="diabetes" className="bg-slate-800">Diabetes</option>
              <option value="pcos" className="bg-slate-800">PCOS</option>
              <option value="thyroid" className="bg-slate-800">Thyroid Issues</option>
              <option value="multiple" className="bg-slate-800">Multiple Conditions</option>
            </select>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex justify-end">
          <button type="submit" className="glass-button flex items-center justify-center gap-2 w-full md:w-auto">
            Analyze Health Risk
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
