import fetch from 'node-fetch';

const API_URL = 'http://localhost:3000/api/trpc/leads.create';

const testLead = {
  nombrePadre: 'Test Padre García',
  nombreJugador: 'Test Jugador García',
  edadJugador: 12,
  telefono: '+34 666 777 888',
  email: 'test@example.com',
  utmSource: 'facebook',
  utmMedium: 'cpc',
  utmCampaign: 'summer_clinic_2026',
  utmContent: 'hero_banner',
  utmTerm: null,
};

async function testLeadCreation() {
  try {
    console.log('📤 Enviando lead de prueba...');
    console.log('Datos:', testLead);
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        0: testLead,
      }),
    });

    const data = await response.json();
    console.log('\n✅ Respuesta del servidor:');
    console.log(JSON.stringify(data, null, 2));

    if (data.result?.data?.success) {
      console.log('\n✅ Lead creado exitosamente!');
      console.log('Lead ID:', data.result.data.lead?.id);
    } else {
      console.log('\n❌ Error al crear lead');
    }
  } catch (error) {
    console.error('\n❌ Error en la prueba:', error.message);
  }
}

testLeadCreation();
