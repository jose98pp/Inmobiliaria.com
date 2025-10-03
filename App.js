/**
 * TerraSale - React Native (single-file)
 * Autor: usuario
 * Dependencias: solo react-native-vector-icons
 */
import React, {useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
  TextInput,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // ya incluido en RN-vector-icons

const {width} = Dimensions.get('window');

/* -------------------- MOCK DATA -------------------- */
const sellers = [
  {
    id: 1,
    name: 'María González',
    role: 'Asesora Senior',
    bio: 'Experta en terrenos comerciales con 10 años de experiencia',
    img: require('./assets/team/avatar.jpg'),
    whatsapp: 'https://wa.me/+59112345678',
    email: 'mailto:maria@terrasale.com',
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    role: 'Asesor Inmobiliario',
    bio: 'Especialista en zonas residenciales y proyectos de inversión',
    img: require('./assets/team/avatar.jpg'),
    whatsapp: 'https://wa.me/+59165037136',
    email: 'mailto:carlos@terrasale.com',
  },
  {
    id: 3,
    name: 'Ana Martínez',
    role: 'Consultora',
    bio: 'Enfocada en terrenos agrícolas y rurales',
    img: require('./assets/team/avatar.jpg'),
    whatsapp: 'https://wa.me/+59112345680',
    email: 'mailto:ana@terrasale.com',
  },
];

const lands = [
  {
    id: 1,
    location: 'Zona Norte',
    size: '500 m²',
    price: '$45,000',
    features: ['Agua', 'Luz', 'Cerca'],
    images: [
      require('./assets/properties/Casas1.jpg'),
    ],
  },
  {
    id: 2,
    location: 'Centro Histórico',
    size: '350 m²',
    price: '$80,000',
    features: ['Comercial', 'Esquina'],
    images: [
      require('./assets/properties/Casas1.jpg'),
    ],
  },
  {
    id: 3,
    location: 'Zona Sur',
    size: '1000 m²',
    price: '$120,000',
    features: ['Residencial', 'Seguridad'],
    images: [
      require('./assets/properties/Casas1.jpg'),
    ],
  },
];

const stats = [
  {icon: 'emoji-events', label: '10+', title: 'Años de Excelencia'},
  {icon: 'attach-money', label: '500+', title: 'Tratos Exitosos'},
  {icon: 'star', label: '98%', title: 'Satisfacción del Cliente'},
  {icon: 'location-on', label: '100+', title: 'Listados Premium'},
];

const services = [
  {icon: 'attach-money', title: 'Apoyo en Venta', desc: 'Maximiza el valor de tu terreno'},
  {icon: 'description', title: 'Asesoría en Inversiones', desc: 'Oportunidades a largo plazo'},
  {icon: 'people', title: 'Asistencia en Compra', desc: 'Acompañamiento personalizado'},
  {icon: 'description', title: 'Legal y Documentación', desc: 'Gestión segura de trámites'},
];

const testimonials = [
  {
    name: 'Daniel López',
    role: 'Inversor',
    quote: 'Gracias a TerraSale encontré el terreno ideal. Transparentes y eficientes.',
    img: 'https://via.placeholder.com/80',
  },
  {
    name: 'Ana García',
    role: 'Familia joven',
    quote: 'Nos guiaron en cada paso. Seguros durante toda la transacción.',
    img: 'https://via.placeholder.com/80',
  },
];

/* -------------------- NAVEGACIÓN -------------------- */
const PAGES = {
  home: 'Home',
  sellers: 'Vendedores',
  lands: 'Terrenos',
  contact: 'Contacto',
};

/* -------------------- COMPONENTES -------------------- */
const Header = ({currentPage, setCurrentPage}) => {
  return (
    <SafeAreaView style={s.header}>
      <View style={s.headerWrapper}>
        <Text style={s.logo}>🏡 TerraSale</Text>
        <View style={s.nav}>
          {Object.keys(PAGES).map((p) => (
            <TouchableOpacity key={p} onPress={() => setCurrentPage(p)}>
              <Text
                style={[s.navLink, currentPage === p && s.navLinkActive]}>
                {PAGES[p]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const Hero = ({setCurrentPage}) => (
  <View style={s.hero}>
    <Image
      source={require('./assets/hero.jpg')}
      style={s.heroImg}
      resizeMode="cover"
    />
    <View style={s.heroOverlay}>
      <View style={s.heroContent}>
        <Text style={s.heroSubtitle}>DESCUBRE TU SUEÑO</Text>
        <Text style={s.heroTitle}>Un Hogar A La Vez</Text>
        <Text style={s.heroSub}>
          Construyendo confianza, creando sueños. Nuestro equipo te guiará en cada paso del camino.
        </Text>
        <TouchableOpacity style={s.heroBtn} onPress={() => setCurrentPage('lands')}>
          <Text style={s.heroBtnTxt}>Explorar Propiedades</Text>
          <Icon name="arrow-forward" size={20} color="#fff" style={{marginLeft: 8}} />
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const StatsSection = () => (
  <View style={s.statsWrap}>
    <View style={{marginBottom: 32}}>
      <Text style={s.sectionTitle}>Nuestra Trayectoria</Text>
      <Text style={s.sectionSubtitle}>Construyendo confianza a través de los números</Text>
    </View>
    {stats.map((st, i) => (
      <View key={i} style={s.statCard}>
        <Icon name={st.icon} size={32} color="#10b981" />
        <Text style={s.statLabel}>{st.label}</Text>
        <Text style={s.statTitle}>{st.title}</Text>
      </View>
    ))}
  </View>
);

const FeaturedProjects = ({setSelectedLand}) => (
  <View style={s.section}>
    <Text style={s.sectionTitle}>Propiedades Destacadas</Text>
    <Text style={s.sectionSubtitle}>Descubre nuestras mejores oportunidades de inversión</Text>
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={lands}
      keyExtractor={(item) => String(item.id)}
      renderItem={({item}) => (
        <TouchableOpacity
          style={s.projCard}
          onPress={() => setSelectedLand(item)}>
          <Image source={item.images[0]} style={s.projImg} />
          <Text style={s.projLoc}>{item.location}</Text>
          <Text style={s.projSize}>{item.size}</Text>
          <Text style={s.projPrice}>{item.price}</Text>
        </TouchableOpacity>
      )}
    />
  </View>
);

const ServicesSection = () => (
  <View style={s.section}>
    <Text style={s.sectionTitle}>Nuestros Servicios</Text>
    <Text style={s.sectionSubtitle}>Soluciones integrales para todas tus necesidades inmobiliarias</Text>
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={services}
      keyExtractor={(_, i) => String(i)}
      renderItem={({item}) => (
        <View style={s.servCard}>
          <View style={s.servIconBg}>
            <Icon name={item.icon} size={32} color="#10b981" />
          </View>
          <Text style={s.servTitle}>{item.title}</Text>
          <Text style={s.servDesc}>{item.desc}</Text>
          <TouchableOpacity style={s.servLearnMore}>
            <Text style={s.servLearnMoreText}>Más información</Text>
            <Icon name="arrow-forward" size={16} color="#10b981" />
          </TouchableOpacity>
        </View>
      )}
    />
  </View>
);

const TestimonialsSection = () => (
  <View style={s.section}>
    <Text style={s.sectionTitle}>Historias de Clientes</Text>
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={testimonials}
      keyExtractor={(_, i) => String(i)}
      renderItem={({item}) => (
        <View style={s.testiCard}>
          <Image source={{uri: item.img}} style={s.testiImg} />
          <Text style={s.testiQuote}>“{item.quote}”</Text>
          <Text style={s.testiName}>{item.name}</Text>
          <Text style={s.testiRole}>{item.role}</Text>
        </View>
      )}
    />
  </View>
);

const SellersPage = () => (
  <ScrollView contentContainerStyle={s.pagePad}>
    <Text style={s.pageTitle}>Nuestro Equipo</Text>
    {sellers.map((s) => (
      <View key={s.id} style={s.card}>
        <Image source={s.img} style={s.sellerImg} />
        <Text style={s.sellerName}>{s.name}</Text>
        <Text style={s.sellerRole}>{s.role}</Text>
        <Text style={s.sellerBio}>{s.bio}</Text>
        <View style={s.sellerActions}>
          <TouchableOpacity onPress={() => Linking.openURL(s.whatsapp)}>
            <Icon name="phone" size={22} color="#16a34a" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL(s.email)}>
            <Icon name="mail" size={22} color="#0ea5e9" />
          </TouchableOpacity>
        </View>
      </View>
    ))}
  </ScrollView>
);

const LandsPage = ({setSelectedLand}) => (
  <ScrollView contentContainerStyle={s.pagePad}>
    <Text style={s.pageTitle}>Terrenos Disponibles</Text>
    {lands.map((l) => (
      <TouchableOpacity key={l.id} style={s.card} onPress={() => setSelectedLand(l)}>
        <Image source={l.images[0]} style={s.landImg} />
        <Text style={s.landLoc}>{l.location}</Text>
        <Text style={s.landSize}>{l.size}</Text>
        <Text style={s.landPrice}>{l.price}</Text>
        <View style={s.featuresRow}>
          {l.features.map((f, i) => (
            <View key={i} style={s.featurePill}>
              <Text style={s.featureTxt}>{f}</Text>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const ContactPage = () => {
  const [form, setForm] = useState({name: '', email: '', phone: '', message: ''});
  const send = () => {
    Alert.alert('Demo', 'Formulario enviado');
    setForm({name: '', email: '', phone: '', message: ''});
  };
  return (
    <ScrollView contentContainerStyle={s.pagePad}>
      <Text style={s.pageTitle}>Contáctanos</Text>
      <View style={s.form}>
        <TextInput placeholder="Nombre completo" style={s.input} value={form.name} onChangeText={(t) => setForm({...form, name: t})} />
        <TextInput placeholder="Correo" keyboardType="email-address" style={s.input} value={form.email} onChangeText={(t) => setForm({...form, email: t})} />
        <TextInput placeholder="Teléfono" keyboardType="phone-pad" style={s.input} value={form.phone} onChangeText={(t) => setForm({...form, phone: t})} />
        <TextInput placeholder="Mensaje" multiline style={[s.input, {height: 90}]} value={form.message} onChangeText={(t) => setForm({...form, message: t})} />
        <TouchableOpacity style={s.sendBtn} onPress={send}>
          <Text style={s.sendBtnTxt}>Enviar Consulta</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const SellerCard = ({seller}) => (
  <View style={s.card}>
    <Image source={seller.img} style={s.sellerImg} />
    <Text style={s.sellerName}>{seller.name}</Text>
    <Text style={s.sellerRole}>{seller.role}</Text>
    <Text style={s.sellerBio}>{seller.bio}</Text>
    <View style={s.sellerActions}>
      <TouchableOpacity onPress={() => Linking.openURL(seller.whatsapp)}>
        <Icon name="phone" size={22} color="#16a34a" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => Linking.openURL(seller.email)}>
        <Icon name="mail" size={22} color="#0ea5e9" />
      </TouchableOpacity>
    </View>
  </View>
);

const LandModal = ({land, onClose}) => {
  const [idx, setIdx] = useState(0);
  if (!land) return null;
  return (
    <View style={s.modalBackdrop}>
      <TouchableOpacity style={s.modalBackdrop} onPress={onClose} activeOpacity={1} />
      <View style={s.modalContent}>
        <TouchableOpacity onPress={onClose} style={s.modalClose}>
          <Icon name="close" size={24} color="#000" />
        </TouchableOpacity>
        <View style={s.modalGallery}>
          <TouchableOpacity onPress={() => setIdx(Math.max(0, idx - 1))}>
            <Icon name="chevron-left" size={32} color="#0ea5e9" />
          </TouchableOpacity>
          <Image source={land.images[idx]} style={s.modalImg} />
          <TouchableOpacity onPress={() => setIdx(Math.min(land.images.length - 1, idx + 1))}>
            <Icon name="chevron-right" size={32} color="#0ea5e9" />
          </TouchableOpacity>
        </View>
        <Text style={s.modalIdx}>{idx + 1} / {land.images.length}</Text>
        <Text style={s.modalTitle}>{land.location}</Text>
        <Text style={s.modalSize}>{land.size}</Text>
        <Text style={s.modalPrice}>{land.price}</Text>
        <View style={s.modalFeatures}>
          {land.features.map((f, i) => (
            <View key={i} style={s.featurePill}>
              <Text style={s.featureTxt}>{f}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity style={s.modalVisitBtn} onPress={() => Linking.openURL('https://wa.me/+59112345678')}>
          <Text style={s.modalVisitBtnTxt}>Agendar Visita</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

/* -------------------- APP RAÍZ -------------------- */
export default function App() {
  const [page, setPage] = useState('home');
  const [selectedLand, setSelectedLand] = useState(null);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <ScrollView>
            <Hero setCurrentPage={setPage} />
            <StatsSection />
            <FeaturedProjects setSelectedLand={setSelectedLand} />
            <ServicesSection />
            <TestimonialsSection />
            <View style={s.section}>
              <Text style={s.sectionTitle}>Nuestros Asesores</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={sellers}
                keyExtractor={(item) => String(item.id)}
                renderItem={({item}) => <SellerCard seller={item} />}
              />
            </View>
          </ScrollView>
        );
      case 'sellers':
        return <SellersPage />;
      case 'lands':
        return <LandsPage setSelectedLand={setSelectedLand} />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <ScrollView>
            <Hero setCurrentPage={setPage} />
          </ScrollView>
        );
    }
  };

  return (
    <View style={{flex: 1}}>
      <Header currentPage={page} setCurrentPage={setPage} />
      {renderPage()}
      <LandModal land={selectedLand} onClose={() => setSelectedLand(null)} />
    </View>
  );
}

/* -------------------- ESTILOS -------------------- */
const s = StyleSheet.create({
  header: {backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9'},
  headerWrapper: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16},
  logo: {color: '#1e293b', fontSize: 22, fontWeight: '900'},
  nav: {flexDirection: 'row', gap: 20},
  navLink: {color: '#64748b', fontSize: 15, fontWeight: '600'},
  navLinkActive: {color: '#0f172a', fontWeight: '700'},
  hero: {height: 480, justifyContent: 'center'},
  heroImg: {...StyleSheet.absoluteFillObject, width: '100%', height: 480},
  heroOverlay: {backgroundColor: 'rgba(15,23,42,0.7)', ...StyleSheet.absoluteFillObject, justifyContent: 'center'},
  heroContent: {paddingHorizontal: 24, maxWidth: 600},
  heroSubtitle: {color: '#f8fafc', fontSize: 14, fontWeight: '700', letterSpacing: 2, marginBottom: 12},
  heroTitle: {color: '#fff', fontSize: 40, fontWeight: '900', lineHeight: 48, marginBottom: 16},
  heroSub: {color: '#e2e8f0', fontSize: 16, lineHeight: 24, marginBottom: 32, fontWeight: '500'},
  heroBtn: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#10b981', paddingHorizontal: 32, paddingVertical: 16, borderRadius: 8, alignSelf: 'flex-start', elevation: 4},
  heroBtnTxt: {color: '#fff', fontWeight: '700', fontSize: 16},
  section: {paddingVertical: 40, paddingHorizontal: 16},
  sectionTitle: {fontSize: 32, fontWeight: '900', marginBottom: 8, textAlign: 'center', color: '#0f172a'},
  sectionSubtitle: {fontSize: 16, color: '#64748b', textAlign: 'center', marginBottom: 32},
  statsWrap: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingVertical: 24, backgroundColor: '#f8fafc'},
  statCard: {backgroundColor: '#fff', borderRadius: 16, padding: 24, margin: 8, alignItems: 'center', width: width * 0.42, elevation: 2, borderWidth: 1, borderColor: '#e2e8f0'},
  statLabel: {fontSize: 36, fontWeight: '900', color: '#10b981', marginBottom: 8},
  statTitle: {fontSize: 14, color: '#475569', fontWeight: '600', textAlign: 'center'},
  projCard: {backgroundColor: '#fff', borderRadius: 16, marginHorizontal: 8, width: width * 0.8, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12},
  projImg: {height: 220, borderTopLeftRadius: 16, borderTopRightRadius: 16},
  projLoc: {fontWeight: '800', fontSize: 20, paddingHorizontal: 16, paddingTop: 16, color: '#0f172a'},
  projSize: {color: '#64748b', fontSize: 15, paddingHorizontal: 16, marginTop: 4},
  projPrice: {color: '#10b981', fontWeight: '800', fontSize: 24, paddingHorizontal: 16, paddingVertical: 16},
  servCard: {backgroundColor: '#fff', borderRadius: 16, padding: 24, marginHorizontal: 8, width: width * 0.7, elevation: 2, borderWidth: 1, borderColor: '#e2e8f0'},
  servTitle: {fontWeight: '800', marginTop: 16, textAlign: 'left', fontSize: 20, color: '#0f172a'},
  servDesc: {fontSize: 15, color: '#64748b', textAlign: 'left', marginTop: 8, lineHeight: 22},
  testiCard: {backgroundColor: '#fff', borderRadius: 12, padding: 16, marginHorizontal: 8, width: width * 0.75, elevation: 3, shadowColor: '#0ea5e9', shadowOpacity: 0.3, shadowRadius: 6},
  testiImg: {width: 64, height: 64, borderRadius: 32, alignSelf: 'center', marginBottom: 8},
  testiQuote: {fontStyle: 'italic', color: '#334155', fontSize: 14, textAlign: 'center'},
  testiName: {fontWeight: 'bold', marginTop: 8, textAlign: 'center', fontSize: 16, color: '#0ea5e9'},
  testiRole: {fontSize: 14, color: '#0ea5e9', textAlign: 'center', marginTop: 2},
  pagePad: {padding: 20},
  pageTitle: {fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#111'},
  card: {backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6},
  sellerImg: {width: 96, height: 96, borderRadius: 48, alignSelf: 'center', marginBottom: 12},
  sellerName: {fontWeight: 'bold', fontSize: 18, textAlign: 'center', color: '#111'},
  sellerRole: {color: '#0ea5e9', fontSize: 16, textAlign: 'center', marginTop: 2},
  sellerBio: {color: '#64748b', fontSize: 14, textAlign: 'center', marginVertical: 8},
  sellerActions: {flexDirection: 'row', justifyContent: 'center', gap: 24, marginTop: 12},
  landImg: {height: 180, borderRadius: 12, marginBottom: 12},
  landLoc: {fontWeight: 'bold', fontSize: 18, color: '#111'},
  landSize: {color: '#64748b', fontSize: 16, marginTop: 2},
  landPrice: {color: '#16a34a', fontWeight: 'bold', fontSize: 20, marginTop: 4},
  featuresRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 8},
  featurePill: {backgroundColor: '#dbeafe', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, marginRight: 8, marginBottom: 6},
  featureTxt: {color: '#1d4ed8', fontSize: 13, fontWeight: '600'},
  form: {backgroundColor: '#fff', borderRadius: 12, padding: 20, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6},
  input: {borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 16, fontSize: 16, color: '#111'},
  sendBtn: {backgroundColor: '#16a34a', padding: 16, borderRadius: 8, alignItems: 'center', elevation: 2},
  sendBtnTxt: {color: '#fff', fontWeight: 'bold', fontSize: 16},
  modalBackdrop: {position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,.6)', zIndex: 10},
  modalContent: {position: 'absolute', top: '10%', left: '5%', right: '5%', backgroundColor: '#fff', borderRadius: 16, padding: 20, zIndex: 11, elevation: 5},
  modalClose: {alignSelf: 'flex-end', marginBottom: 12},
  modalGallery: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  modalImg: {width: width * 0.7, height: 220, borderRadius: 16},
  modalIdx: {alignSelf: 'center', marginVertical: 6, color: '#64748b', fontSize: 14},
  modalTitle: {fontWeight: 'bold', fontSize: 20, marginTop: 8, color: '#111'},
  modalSize: {color: '#64748b', fontSize: 16, marginTop: 4},
  modalPrice: {color: '#16a34a', fontWeight: 'bold', fontSize: 22, marginTop: 6},
  modalFeatures: {flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10},
  modalVisitBtn: {backgroundColor: '#10b981', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 14},
  modalVisitBtnTxt: {color: '#fff', fontWeight: 'bold', fontSize: 16},
  servIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#f0fdf4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8
  },
  servLearnMore: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 4
  },
  servLearnMoreText: {
    color: '#10b981',
    fontWeight: '600',
    fontSize: 14
  }
});
