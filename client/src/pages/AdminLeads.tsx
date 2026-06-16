import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const ADMIN_PASSWORD = 'saft2026admin'; // Cambiar en producción

export default function AdminLeads() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSource, setFilterSource] = useState('');

  // Obtener todos los leads
  const { data: leads, isLoading } = trpc.leads.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword('');
    } else {
      alert('Contraseña incorrecta');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
  };

  const handleExportCSV = () => {
    if (!leads) return;

    const headers = ['ID', 'Padre', 'Jugador', 'Edad', 'Teléfono', 'Email', 'Fuente', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Fecha'];
    const rows = leads.map(lead => [
      lead.id,
      lead.nombrePadre,
      lead.nombreJugador,
      lead.edadJugador,
      lead.telefono,
      lead.email,
      lead.leadSource,
      lead.utmSource || '',
      lead.utmMedium || '',
      lead.utmCampaign || '',
      format(new Date(lead.createdAt), 'dd/MM/yyyy HH:mm', { locale: es }),
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_${format(new Date(), 'yyyy-MM-dd_HHmmss')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-black flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 border-orange-200">
          <h1 className="text-3xl font-bold text-center mb-2 text-orange-600">Panel Admin</h1>
          <p className="text-center text-gray-600 mb-6">SAFT Summer Clinic - Gestión de Leads</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa la contraseña"
                className="w-full"
              />
            </div>
            <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
              Acceder
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  const filteredLeads = leads?.filter(lead => {
    const matchesSearch =
      lead.nombrePadre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.nombreJugador.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.telefono.includes(searchTerm);

    const matchesSource = !filterSource || lead.utmSource === filterSource;

    return matchesSearch && matchesSource;
  }) || [];

  const sources = Array.from(new Set(leads?.map(l => l.utmSource).filter(Boolean) || []));

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-orange-600 mb-2">Panel Admin</h1>
            <p className="text-gray-600">Gestión de Leads - SAFT Summer Clinic</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="border-orange-200">
            Cerrar sesión
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 border-orange-200">
            <p className="text-gray-600 text-sm font-medium">Total de Leads</p>
            <p className="text-4xl font-bold text-orange-600 mt-2">{leads?.length || 0}</p>
          </Card>
          <Card className="p-6 border-orange-200">
            <p className="text-gray-600 text-sm font-medium">Leads esta semana</p>
            <p className="text-4xl font-bold text-orange-600 mt-2">
              {leads?.filter(l => {
                const leadDate = new Date(l.createdAt);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return leadDate > weekAgo;
              }).length || 0}
            </p>
          </Card>
          <Card className="p-6 border-orange-200">
            <p className="text-gray-600 text-sm font-medium">Edad promedio</p>
            <p className="text-4xl font-bold text-orange-600 mt-2">
              {leads && leads.length > 0
                ? Math.round(leads.reduce((sum, l) => sum + l.edadJugador, 0) / leads.length)
                : 0}
            </p>
          </Card>
        </div>

        {/* Filtros */}
        <Card className="p-6 mb-8 border-orange-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar por nombre, email o teléfono
              </label>
              <Input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar..."
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filtrar por fuente (UTM)
              </label>
              <select
                value={filterSource}
                onChange={(e) => setFilterSource(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500"
              >
                <option value="">Todas las fuentes</option>
                {sources.map((source: string | null) => (
                  <option key={source || 'directa'} value={source || ''}>
                    {source || 'Directa'}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <Button onClick={handleExportCSV} className="mt-4 bg-orange-600 hover:bg-orange-700">
            📥 Exportar a CSV
          </Button>
        </Card>

        {/* Tabla de Leads */}
        <Card className="border-orange-200 overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-gray-600">Cargando leads...</div>
          ) : filteredLeads.length === 0 ? (
            <div className="p-8 text-center text-gray-600">No hay leads que coincidan con los filtros</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-orange-50 border-b-2 border-orange-200">
                    <TableHead className="text-orange-900 font-bold">ID</TableHead>
                    <TableHead className="text-orange-900 font-bold">Padre</TableHead>
                    <TableHead className="text-orange-900 font-bold">Jugador</TableHead>
                    <TableHead className="text-orange-900 font-bold">Edad</TableHead>
                    <TableHead className="text-orange-900 font-bold">Teléfono</TableHead>
                    <TableHead className="text-orange-900 font-bold">Email</TableHead>
                    <TableHead className="text-orange-900 font-bold">Fuente</TableHead>
                    <TableHead className="text-orange-900 font-bold">Fecha</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead: any, idx: number) => (
                    <TableRow key={lead.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-orange-50'}>
                      <TableCell className="font-mono text-sm">{lead.id}</TableCell>
                      <TableCell className="font-medium">{lead.nombrePadre}</TableCell>
                      <TableCell>{lead.nombreJugador}</TableCell>
                      <TableCell className="text-center">{lead.edadJugador}</TableCell>
                      <TableCell className="font-mono text-sm">{lead.telefono}</TableCell>
                      <TableCell className="font-mono text-sm text-blue-600">{lead.email}</TableCell>
                      <TableCell>
                        <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                          {lead.utmSource || 'Directa'}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {format(new Date(lead.createdAt), 'dd/MM/yyyy HH:mm', { locale: es })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Mostrando {filteredLeads.length} de {leads?.length || 0} leads</p>
        </div>
      </div>
    </div>
  );
}
