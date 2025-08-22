const User = require('../models/User');
const Aseguradora = require('../models/Aseguradora');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  try {
    console.log('🌱 Iniciando seed de datos...');

    // Crear usuarios de prueba
    const users = [
      {
        nombre: 'Admin SeguroSim',
        email: 'admin@segurosim.com',
        password: 'admin123',
        rol: 'administrador',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face'
      },
      {
        nombre: 'Agente Juan Pérez',
        email: 'agente@segurosim.com',
        password: 'agente123',
        rol: 'agente',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face'
      },
      {
        nombre: 'Cliente María García',
        email: 'cliente@segurosim.com',
        password: 'cliente123',
        rol: 'cliente',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face'
      }
    ];

    // Crear usuarios
    const createdUsers = [];
    for (const userData of users) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const user = new User({
          ...userData,
          password: hashedPassword
        });
        await user.save();
        createdUsers.push(user);
        console.log(`✅ Usuario creado: ${userData.email}`);
      } else {
        console.log(`⏭️ Usuario ya existe: ${userData.email}`);
        createdUsers.push(existingUser);
      }
    }

    // Crear aseguradoras de prueba
    const aseguradoras = [
      {
        nombre: 'HUMANO Seguros',
        logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop&crop=center',
        telefono: '+1 (809) 565-9595',
        email: 'info@humano.com.do',
        website: 'https://www.humano.com.do',
        direccion: 'Av. Abraham Lincoln 1061, Santo Domingo',
        rating: 4.8,
        clientes: 1250000,
        planes: 45,
        estado: 'activa',
        especialidad: 'Seguros de Salud',
        descripcion: 'Líder en seguros de salud en República Dominicana con más de 30 años de experiencia.',
        creadoPor: createdUsers[1]._id // Agente
      },
      {
        nombre: 'Seguros Banreservas',
        logo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=80&h=80&fit=crop&crop=center',
        telefono: '+1 (809) 960-2121',
        email: 'contacto@banreservas.com',
        website: 'https://www.banreservas.com',
        direccion: 'Av. 27 de Febrero 206, Santo Domingo',
        rating: 4.6,
        clientes: 850000,
        planes: 38,
        estado: 'activa',
        especialidad: 'Seguros Generales',
        descripcion: 'Compañía de seguros del Grupo Banreservas, ofreciendo soluciones integrales.',
        creadoPor: createdUsers[1]._id // Agente
      },
      {
        nombre: 'Seguros Universal',
        logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=80&h=80&fit=crop&crop=center',
        telefono: '+1 (809) 565-9595',
        email: 'info@universal.com.do',
        website: 'https://www.universal.com.do',
        direccion: 'Av. Winston Churchill 1000, Santo Domingo',
        rating: 4.4,
        clientes: 650000,
        planes: 32,
        estado: 'activa',
        especialidad: 'Seguros de Vida',
        descripcion: 'Especialistas en seguros de vida y protección familiar con más de 25 años en el mercado.',
        creadoPor: createdUsers[1]._id // Agente
      }
    ];

    // Crear aseguradoras
    const createdAseguradoras = [];
    for (const aseguradoraData of aseguradoras) {
      const existingAseguradora = await Aseguradora.findOne({ nombre: aseguradoraData.nombre });
      if (!existingAseguradora) {
        const aseguradora = new Aseguradora(aseguradoraData);
        await aseguradora.save();
        createdAseguradoras.push(aseguradora);
        console.log(`✅ Aseguradora creada: ${aseguradoraData.nombre}`);
      } else {
        console.log(`⏭️ Aseguradora ya existe: ${aseguradoraData.nombre}`);
        createdAseguradoras.push(existingAseguradora);
      }
    }

    // Crear planes de ejemplo
    const Plan = require('../models/Plan');
    const planes = [
      {
        nombre: 'Plan Full Premium HUMANO',
        descripcion: 'Cobertura completa para vehículos con protección total y asistencia 24/7',
        categoria: 'auto',
        precio: 15000,
        rating: 4.8,
        ventas: 1250,
        estado: 'activo',
        cobertura: {
          tipo: 'Completa',
          descripcion: 'Cobertura total con asistencia 24/7'
        },
        imagen: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
        creadoPor: createdUsers[1]._id, // Agente
        aseguradora: createdAseguradoras[0]._id // HUMANO Seguros
      },
      {
        nombre: 'Seguro Hogar Plus',
        descripcion: 'Protección integral para tu hogar y familia con cobertura contra desastres naturales',
        categoria: 'hogar',
        precio: 8500,
        rating: 4.6,
        ventas: 890,
        estado: 'activo',
        cobertura: {
          tipo: 'Estándar',
          descripcion: 'Protección contra desastres naturales'
        },
        imagen: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
        creadoPor: createdUsers[1]._id, // Agente
        aseguradora: createdAseguradoras[1]._id // Seguros Banreservas
      },
      {
        nombre: 'Vida Protección Familiar',
        descripcion: 'Seguridad financiera para tu familia con cobertura de muerte e invalidez',
        categoria: 'vida',
        precio: 12000,
        rating: 4.9,
        ventas: 650,
        estado: 'activo',
        cobertura: {
          tipo: 'Premium',
          descripcion: 'Cobertura de muerte e invalidez'
        },
        imagen: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
        creadoPor: createdUsers[1]._id, // Agente
        aseguradora: createdAseguradoras[2]._id // Seguros Universal
      }
    ];

    // Crear planes
    for (const planData of planes) {
      const existingPlan = await Plan.findOne({ nombre: planData.nombre });
      if (!existingPlan) {
        const plan = new Plan(planData);
        await plan.save();
        console.log(`✅ Plan creado: ${planData.nombre}`);
      } else {
        console.log(`⏭️ Plan ya existe: ${planData.nombre}`);
      }
    }

    console.log('🎉 Seed completado exitosamente!');
    console.log('\n📋 Credenciales de prueba:');
    console.log('👤 Admin: admin@segurosim.com / admin123');
    console.log('👨‍💼 Agente: agente@segurosim.com / agente123');
    console.log('👩 Cliente: cliente@segurosim.com / cliente123');

  } catch (error) {
    console.error('❌ Error en seed:', error);
  }
};

module.exports = seedData;
