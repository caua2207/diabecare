import { useState } from 'react';
import { LoginSimple as Login } from './components/loginSimple';
import { RegisterSimple as Register } from './components/registerSimple';
import { DashboardSimple as Dashboard } from './components/dashboardSimple';

type AppState = 'login' | 'register' | 'dashboard';

export interface MedicationRequest {
  id: string;
  patientName: string;
  patientAddress: string;
  requestDate: Date;
  status: 'pending' | 'approved' | 'delivered';
}

interface User {
  nome: string;
  endereco: string;
  cpf: string;
  cartaoSus: string;
  senha: string;
}

export interface CalendarEntry {
  id: string;
  date: string;
  type: 'glicemia' | 'consulta' | 'refeicao';
  time: string;
  value?: string;
  description: string;
  patientCpf: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  patientCpf: string;
  schedules: string[];
}

export interface ExamRequest {
  id: string;
  patientCpf: string;
  patientName: string;
  examType: string;
  description: string;
  requestedDate: Date;
  scheduledDate: string;
  scheduledTime: string;
  status: 'pending' | 'scheduled' | 'completed';
}

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('login');
  const [currentUser, setCurrentUser] = useState<string>('');
  const [currentUserCpf, setCurrentUserCpf] = useState<string>('');
  const [medicationRequests, setMedicationRequests] = useState<MedicationRequest[]>([]);
  const [calendarEntries, setCalendarEntries] = useState<CalendarEntry[]>([]);
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: 'med-01',
      name: 'Metformina',
      dosage: '500mg',
      patientCpf: '111.111.111-11',
      schedules: ['08:00', '20:00']
    }
  ]);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([
    {
      nome: 'Maria Silva Santos',
      endereco: 'Rua das Flores, 123, Centro, Saquarema - RJ',
      cpf: '111.111.111-11',
      cartaoSus: '123 4567 8901 2345',
      senha: '123456'
    },
    {
      nome: 'João Pedro Oliveira',
      endereco: 'Av. Principal, 456, Bacaxá, Saquarema - RJ',
      cpf: '222.222.222-22',
      cartaoSus: '234 5678 9012 3456',
      senha: '123456'
    },
    {
      nome: 'Ana Paula Costa',
      endereco: 'Rua do Comércio, 789, Sampaio Correia, Saquarema - RJ',
      cpf: '333.333.333-33',
      cartaoSus: '345 6789 0123 4567',
      senha: '123456'
    }
  ]);

  const handleLogin = (cpf: string, password: string) => {
    const user = registeredUsers.find(
      (item) => item.cpf === cpf && item.senha === password
    );

    if (!user) {
      alert('CPF ou senha inválidos. Verifique e tente novamente.');
      return;
    }

    setCurrentUser(user.nome);
    setCurrentUserCpf(user.cpf);
    setCurrentState('dashboard');
  };

  const handleRegister = (userData: User) => {
    const exists = registeredUsers.some((user) => user.cpf === userData.cpf);

    if (exists) {
      alert('Já existe um usuário cadastrado com este CPF.');
      return;
    }

    setRegisteredUsers((prev) => [...prev, userData]);
    alert('Cadastro realizado com sucesso! Agora faça login.');
    setCurrentState('login');
  };

  const handleLogout = () => {
    setCurrentUser('');
    setCurrentUserCpf('');
    setCurrentState('login');
  };

  const handleMedicationRequest = (patientName: string, patientAddress: string) => {
    setMedicationRequests((prev) => [
      ...prev,
      {
        id: `req-${prev.length + 1}`,
        patientName,
        patientAddress,
        requestDate: new Date(),
        status: 'pending'
      }
    ]);

    alert('Solicitação de medicamento registrada com sucesso.');
  };

  const handleAddCalendarEntry = (entry: Omit<CalendarEntry, 'id' | 'patientCpf'>) => {
    if (!currentUserCpf) return;

    setCalendarEntries((prev) => [
      ...prev,
      {
        ...entry,
        id: `entry-${prev.length + 1}`,
        patientCpf: currentUserCpf
      }
    ]);
  };

  const handleUpdateMedicationSchedules = (medicationId: string, schedules: string[]) => {
    setMedications((prev) =>
      prev.map((med) =>
        med.id === medicationId ? { ...med, schedules } : med
      )
    );
  };

  const currentView = () => {
    switch (currentState) {
      case 'register':
        return (
          <Register
            onRegister={handleRegister}
            onBack={() => setCurrentState('login')}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            user={currentUser}
            userCpf={currentUserCpf}
            onLogout={handleLogout}
            onMedicationRequest={handleMedicationRequest}
            calendarEntries={calendarEntries}
            onAddCalendarEntry={handleAddCalendarEntry}
            medications={medications}
            onUpdateMedicationSchedules={handleUpdateMedicationSchedules}
          />
        );
      default:
        return (
          <Login
            onLogin={handleLogin}
            onNavigateToRegister={() => setCurrentState('register')}
          />
        );
    }
  };

  return <>{currentView()}</>;
}