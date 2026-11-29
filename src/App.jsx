import React, { useState, useEffect } from 'react';
import {
  Store, ShoppingBag, User, Home, Search, MapPin, Phone, Plus, Minus,
  CheckCircle, Clock, Truck, MessageCircle, ShieldCheck, Download,
  AlertTriangle, Users, RefreshCw, Smartphone, Monitor, LogOut, Power
} from 'lucide-react';

const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Nasi Uduk Betawi & Ayam Goreng',
    merchant: 'Warung Bu Siti',
    block: 'Blok A',
    houseNo: 'No. 12',
    phone: '6281234567801',
    category: 'Kuliner',
    price: 15000,
    isOpen: true,
    isPO: false,
    desc: 'Nasi uduk hangat, bihun goreng, orek tempe, sambal kacang.'
  },
  {
    id: 'p2',
    name: 'Galon Aqua / Isi Ulang + Antar',
    merchant: 'Depot Tirta Berbunga',
    block: 'Blok B',
    houseNo: 'No. 04',
    phone: '6281234567802',
    category: 'Warung',
    price: 7000,
    isOpen: true,
    isPO: false,
    desc: 'Air RO higienis, siap antar langsung ke depan pintu blok.'
  },
  {
    id: 'p3',
    name: 'Cuci Setrika Kiloan (Express 1 Hari)',
    merchant: 'Laundry Bersih Wangi',
    block: 'Blok C',
    houseNo: 'No. 09',
    phone: '6281234567803',
    category: 'Jasa Warga',
    price: 8000,
    isOpen: true,
    isPO: false,
    desc: 'Harga per kg. Gratis jemput-antar untuk area Cikampek Berbunga.'
  },
  {
    id: 'p4',
    name: 'PO Risoles Mayo & Pastel (Isi 6)',
    merchant: 'Dapur Mba Rina',
    block: 'Blok A',
    houseNo: 'No. 18',
    phone: '6281234567804',
    category: 'Menu PO',
    price: 20000,
    isOpen: true,
    isPO: true,
    desc: 'Buka PO sampai jam 14.00 WIB, pengantaran sore jam 16.00 WIB.'
  },
  {
    id: 'p5',
    name: 'Jasa Cuci AC Split (0.5 - 1 PK)',
    merchant: 'Teknik Pak Budi',
    block: 'Blok D',
    houseNo: 'No. 02',
    phone: '6281234567805',
    category: 'Jasa Warga',
    price: 65000,
    isOpen: false,
    isPO: false,
    desc: 'Pembersihan evaporator, cek freon, garansi dingin.'
  }
];

const INITIAL_USERS = [
  { id: 'u1', name: 'Budi Santoso', block: 'Blok A', houseNo: 'No. 15', phone: '6281299990001', role: 'Warga Pembeli', status: 'Verified' },
  { id: 'u2', name: 'Ibu Siti Aminah', block: 'Blok A', houseNo: 'No. 12', phone: '6281234567801', role: 'Mitra UMKM', status: 'Verified' },
  { id: 'u3', name: 'Rizky Pratama', block: 'Blok C', houseNo: 'No. 03', phone: '6281299990003', role: 'Kurir Warga', status: 'Verified' },
  { id: 'u4', name: 'Dewi Lestari', block: 'Blok E', houseNo: 'No. 07', phone: '6281299990004', role: 'Warga Pembeli', status: 'Pending' }
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-101',
    buyerName: 'Budi Santoso',
    buyerAddress: 'Blok A No. 15',
    merchant: 'Warung Bu Siti',
    itemsSummary: '2x Nasi Uduk Betawi & Ayam Goreng',
    delivery: 'Kurir Karang Taruna',
    deliveryFee: 2500,
    payment: 'QRIS',
    total: 32500,
    status: 'Menunggu Kurir',
    minutesElapsed: 18,
    createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  },
  {
    id: 'ORD-102',
    buyerName: 'Ibu Ani',
    buyerAddress: 'Blok B No. 08',
    merchant: 'Depot Tirta Berbunga',
    itemsSummary: '2x Galon Aqua / Isi Ulang',
    delivery: 'Ambil Sendiri',
    deliveryFee: 0,
    payment: 'COD',
    total: 14000,
    status: 'Selesai',
    minutesElapsed: 5,
    createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  }
];

const BLOCKS = ['Semua Blok', 'Blok A', 'Blok B', 'Blok C', 'Blok D', 'Blok E'];
const CATEGORIES = ['Semua', 'Kuliner', 'Warung', 'Jasa Warga', 'Menu PO'];

export default function App() {
  const [viewMode, setViewMode] = useState('mobile'); // 'mobile' | 'admin'
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'cart' | 'orders' | 'merchant' | 'account'

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('kh_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('kh_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('kh_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('kh_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0];
  });

  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedBlock, setSelectedBlock] = useState('Semua Blok');
  const [deliveryMethod, setDeliveryMethod] = useState('Kurir Karang Taruna');
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [syncMessage, setSyncMessage] = useState('');

  // Form tambah produk UMKM
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Kuliner');
  const [newProdDesc, setNewProdDesc] = useState('');

  useEffect(() => {
    localStorage.setItem('kh_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kh_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('kh_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kh_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const formatRp = (num) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = cart.length > 0 && deliveryMethod === 'Kurir Karang Taruna' ? 2500 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const itemsSummary = cart.map((i) => `${i.qty}x ${i.name}`).join(', ');
    const newOrder = {
      id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
      buyerName: currentUser.name,
      buyerAddress: `${currentUser.block} ${currentUser.houseNo}`,
      merchant: cart[0].merchant,
      itemsSummary,
      delivery: deliveryMethod,
      deliveryFee,
      payment: paymentMethod,
      total: grandTotal,
      status: deliveryMethod === 'Kurir Karang Taruna' ? 'Menunggu Kurir' : 'Diproses Penjual',
      minutesElapsed: 1,
      createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setOrders([newOrder, ...orders]);

    // Buka WhatsApp otomatis dengan format struk
    const waText = encodeURIComponent(
      `Halo ${cart[0].merchant}, saya *${currentUser.name}* (${currentUser.block} ${currentUser.houseNo}) pesan lewat *KumbangHub*:\n\n` +
      cart.map((i) => `- ${i.qty}x ${i.name} (${formatRp(i.price * i.qty)})`).join('\n') +
      `\n\nPengiriman: ${deliveryMethod} (${formatRp(deliveryFee)})\nPembayaran: ${paymentMethod}\n*Total: ${formatRp(grandTotal)}*\nID Pesanan: ${newOrder.id}`
    );
    window.open(`https://wa.me/${cart[0].phone}?text=${waText}`, '_blank');

    setCart([]);
    setActiveTab('orders');
  };

  const toggleProductStatus = (id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, isOpen: !p.isOpen } : p)));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;
    const newItem = {
      id: `p-${Date.now()}`,
      name: newProdName,
      merchant: currentUser.name,
      block: currentUser.block,
      houseNo: currentUser.houseNo,
      phone: currentUser.phone,
      category: newProdCategory,
      price: Number(newProdPrice),
      isOpen: true,
      isPO: newProdCategory === 'Menu PO',
      desc: newProdDesc || 'Produk lokal warga Perumahan Cikampek Berbunga.'
    };
    setProducts([newItem, ...products]);
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDesc('');
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const toggleUserVerify = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === 'Verified' ? 'Suspended' : 'Verified' } : u))
    );
  };

  const exportCSV = () => {
    const headers = ['ID Pesanan,Waktu,Pembeli,Alamat,Lapak UMKM,Item,Pengiriman,Ongkir,Pembayaran,Total,Status'];
    const rows = orders.map(
      (o) =>
        `${o.id},${o.createdAt},"${o.buyerName}","${o.buyerAddress}","${o.merchant}","${o.itemsSummary}",${o.delivery},${o.deliveryFee},${o.payment},${o.total},${o.status}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Laporan_KumbangHub_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const simulateSheetsSync = () => {
    setSyncMessage('Menyinkronkan data ke Google Sheets RT/RW...');
    setTimeout(() => {
      setSyncMessage(`Berhasil sinkronisasi ${orders.length} transaksi ke Google Sheets (${new Date().toLocaleTimeString('id-ID')})`);
    }, 1000);
  };

  const filteredProducts = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.merchant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchBlock = selectedBlock === 'Semua Blok' || p.block === selectedBlock;
    return matchSearch && matchCat && matchBlock;
  });

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalCourierKas = orders.reduce((s, o) => s + o.deliveryFee, 0);
  const delayedOrders = orders.filter((o) => o.status === 'Menunggu Kurir' && o.minutesElapsed > 15);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Mode Switcher Bar */}
      <div className="bg-slate-900 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-sm">K</div>
          <div>
            <span className="font-bold text-sm tracking-wide">KumbangHub</span>
            <span className="hidden sm:inline text-xs text-slate-400 ml-2">Perumahan Cikampek Berbunga</span>
          </div>
        </div>
        <div className="flex bg-slate-800 p-1 rounded-lg text-xs font-medium">
          <button
            onClick={() => setViewMode('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition ${
              viewMode === 'mobile' ? 'bg-emerald-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> HP Warga (Android)
          </button>
          <button
            onClick={() => setViewMode('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition ${
              viewMode === 'admin' ? 'bg-emerald-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Web Dashboard Admin RT/RW
          </button>
        </div>
      </div>

      {/* VIEW 1: MOBILE ANDROID APP */}
      {viewMode === 'mobile' ? (
        <div className="flex-1 flex justify-center py-4 px-2">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col h-[82vh] min-h-[600px]">
            {/* App Header */}
            <div className="bg-emerald-600 text-white p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-emerald-100 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {currentUser.block} {currentUser.houseNo} • {currentUser.role}
                  </p>
                  <h1 className="font-bold text-lg">Halo, {currentUser.name.split(' ')[0]}!</h1>
                </div>
                <span className="bg-emerald-700/80 text-xs px-2.5 py-1 rounded-full border border-emerald-400/40">
                  Cikampek Berbunga
                </span>
              </div>
            </div>

            {/* Main Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {activeTab === 'home' && (
                <>
                  {/* Search */}
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Cari makanan, galon, laundry..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  {/* Filter Kategori & Blok */}
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
                          selectedCategory === cat
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white text-slate-600 border border-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Filter Lokasi Blok:</span>
                    <select
                      value={selectedBlock}
                      onChange={(e) => setSelectedBlock(e.target.value)}
                      className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700"
                    >
                      {BLOCKS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  {/* Product List */}
                  <div className="space-y-3">
                    {filteredProducts.map((p) => {
                      const isNeighbor = p.block === currentUser.block;
                      return (
                        <div key={p.id} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.isOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                  {p.isOpen ? 'BUKA' : 'TUTUP'}
                                </span>
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                  {p.block} {p.houseNo}
                                </span>
                                {isNeighbor && (
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                                    Tetangga Dekat
                                  </span>
                                )}
                              </div>
                              <h3 className="font-bold text-sm text-slate-800">{p.name}</h3>
                              <p className="text-xs text-slate-500">{p.merchant}</p>
                              <p className="text-xs text-slate-400 mt-1">{p.desc}</p>
                            </div>
                          </div>
                          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                            <span className="font-bold text-emerald-700 text-sm">{formatRp(p.price)}</span>
                            <button
                              disabled={!p.isOpen}
                              onClick={() => addToCart(p)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 ${
                                p.isOpen
                                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              <Plus className="w-3.5 h-3.5" /> Tambah
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {activeTab === 'cart' && (
                <div className="space-y-4">
                  <h2 className="font-bold text-slate-800">Keranjang Belanja</h2>
                  {cart.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl text-center border border-slate-200">
                      <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                      <p className="text-sm text-slate-500">Keranjang masih kosong.</p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2">
                        {cart.map((item) => (
                          <div key={item.id} className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between items-center">
                            <div>
                              <p className="font-semibold text-sm">{item.name}</p>
                              <p className="text-xs text-emerald-700 font-medium">{formatRp(item.price)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button onClick={() => updateQty(item.id, -1)} className="p-1 bg-slate-100 rounded-lg">
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                              <button onClick={() => updateQty(item.id, 1)} className="p-1 bg-emerald-100 text-emerald-700 rounded-lg">
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-3 text-xs">
                        <div>
                          <label className="font-semibold text-slate-700 block mb-1.5">Metode Pengiriman</label>
                          <div className="grid grid-cols-2 gap-2">
                            {['Kurir Karang Taruna', 'Ambil Sendiri'].map((m) => (
                              <button
                                key={m}
                                onClick={() => setDeliveryMethod(m)}
                                className={`p-2 rounded-xl border text-left ${
                                  deliveryMethod === m ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200'
                                }`}
                              >
                                {m}
                                <span className="block text-[10px] text-slate-500">{m === 'Ambil Sendiri' ? 'Gratis' : 'Flat Rp2.500'}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="font-semibold text-slate-700 block mb-1.5">Pembayaran</label>
                          <div className="grid grid-cols-2 gap-2">
                            {['QRIS', 'COD'].map((pay) => (
                              <button
                                key={pay}
                                onClick={() => setPaymentMethod(pay)}
                                className={`p-2 rounded-xl border text-center ${
                                  paymentMethod === pay ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold' : 'border-slate-200'
                                }`}
                              >
                                {pay === 'QRIS' ? 'QRIS Pedagang' : 'Tunai (COD)'}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 space-y-1">
                          <div className="flex justify-between"><span>Subtotal</span><span>{formatRp(subtotal)}</span></div>
                          <div className="flex justify-between"><span>Ongkir Warga</span><span>{formatRp(deliveryFee)}</span></div>
                          <div className="flex justify-between font-bold text-sm text-emerald-700 pt-1">
                            <span>Total Bayar</span><span>{formatRp(grandTotal)}</span>
                          </div>
                        </div>

                        <button
                          onClick={handleCheckout}
                          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" /> Checkout & Kirim WhatsApp
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="space-y-3">
                  <h2 className="font-bold text-slate-800">Riwayat & Status Pesanan</h2>
                  {orders.map((o) => (
                    <div key={o.id} className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-slate-800">{o.id} • {o.createdAt}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          o.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {o.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-emerald-700">{o.merchant}</p>
                      <p className="text-xs text-slate-600">{o.itemsSummary}</p>
                      <div className="flex justify-between text-xs pt-1 border-t border-slate-100">
                        <span className="text-slate-500">{o.delivery} ({o.payment})</span>
                        <span className="font-bold">{formatRp(o.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'merchant' && (
                <div className="space-y-4">
                  <h2 className="font-bold text-slate-800">Kelola Lapak UMKM</h2>
                  <form onSubmit={handleAddProduct} className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2.5 text-xs">
                    <p className="font-semibold text-slate-700">Tambah Produk / Jasa Baru</p>
                    <input
                      type="text"
                      placeholder="Nama produk / jasa"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full p-2 border border-slate-200 rounded-lg"
                      required
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Harga (Rp)"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg"
                        required
                      />
                      <select
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-lg"
                      >
                        {CATEGORIES.filter((c) => c !== 'Semua').map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      placeholder="Deskripsi singkat"
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full p-2 border border-slate-200 rounded-lg"
                    />
                    <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-xl font-semibold">
                      + Tayangkan ke Katalog Warga
                    </button>
                  </form>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-600">Status Buka/Tutup Lapak</p>
                    {products.map((p) => (
                      <div key={p.id} className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold">{p.name}</p>
                          <p className="text-[11px] text-slate-500">{p.merchant} • {formatRp(p.price)}</p>
                        </div>
                        <button
                          onClick={() => toggleProductStatus(p.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                            p.isOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          <Power className="w-3 h-3" /> {p.isOpen ? 'Buka' : 'Tutup'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'account' && (
                <div className="space-y-4">
                  <div className="bg-emerald-700 text-white p-4 rounded-2xl shadow">
                    <p className="text-[10px] uppercase tracking-wider text-emerald-200">Kartu Warga Digital</p>
                    <h3 className="text-lg font-bold mt-1">{currentUser.name}</h3>
                    <p className="text-xs text-emerald-100">{currentUser.block} {currentUser.houseNo} • Perumahan Cikampek Berbunga</p>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="bg-white/20 px-2.5 py-1 rounded-full">{currentUser.role}</span>
                      <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> {currentUser.status}</span>
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
                    <p className="text-xs font-bold text-slate-700">Ganti Akun Demo (1-Klik)</p>
                    {users.slice(0, 3).map((u) => (
                      <button
                        key={u.id}
                        onClick={() => setCurrentUser(u)}
                        className={`w-full p-2.5 rounded-xl border text-left text-xs flex justify-between items-center ${
                          currentUser.id === u.id ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200'
                        }`}
                      >
                        <div>
                          <p className="font-bold">{u.name}</p>
                          <p className="text-slate-500">{u.role} • {u.block} {u.houseNo}</p>
                        </div>
                        {currentUser.id === u.id && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-slate-200 grid grid-cols-5 py-2 text-[10px] font-medium">
              {[
                { id: 'home', label: 'Beranda', icon: Home },
                { id: 'cart', label: `Keranjang${cart.length ? ` (${cart.length})` : ''}`, icon: ShoppingBag },
                { id: 'orders', label: 'Pesanan', icon: Clock },
                { id: 'merchant', label: 'Lapak', icon: Store },
                { id: 'account', label: 'Akun', icon: User }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 ${
                      activeTab === tab.id ? 'text-emerald-600 font-bold' : 'text-slate-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* VIEW 2: WEB DASHBOARD ADMIN RT/RW & KARANG TARUNA */
        <div className="max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard Monitoring RT/RW & Karang Taruna</h1>
              <p className="text-sm text-slate-500">Pantauan real-time transaksi UMKM, kas kurir warga, dan verifikasi blok Perumahan Cikampek Berbunga.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={simulateSheetsSync}
                className="px-4 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4 text-emerald-600" /> Sinkron Google Sheets
              </button>
              <button
                onClick={exportCSV}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-4 h-4" /> Unduh Laporan CSV / Excel
              </button>
            </div>
          </div>

          {syncMessage && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-xl text-xs font-medium">
              {syncMessage}
            </div>
          )}

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs text-slate-500">Total Perputaran UMKM</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{formatRp(totalRevenue)}</p>
              <p className="text-xs text-emerald-600 mt-1">{orders.length} transaksi tercatat</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs text-slate-500">Kas Kurir Karang Taruna</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1">{formatRp(totalCourierKas)}</p>
              <p className="text-xs text-slate-400 mt-1">Tarif flat Rp2.500 / antar</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs text-slate-500">Lapak UMKM Aktif</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {products.filter((p) => p.isOpen).length} / {products.length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Status buka real-time</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs text-slate-500">Peringatan SLA Kurir (&gt;15 mnt)</p>
              <p className={`text-2xl font-bold mt-1 ${delayedOrders.length > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {delayedOrders.length} Pesanan
              </p>
              <p className="text-xs text-slate-400 mt-1">Perlu tindak lanjut kurir</p>
            </div>
          </div>

          {/* Monitor Pesanan Aktif */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-600" /> Monitor Pesanan & SLA Kurir
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="p-3">ID & Waktu</th>
                    <th className="p-3">Pembeli & Blok</th>
                    <th className="p-3">Lapak UMKM</th>
                    <th className="p-3">Pengiriman</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Status & SLA</th>
                    <th className="p-3">Aksi Admin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((o) => {
                    const isLate = o.status === 'Menunggu Kurir' && o.minutesElapsed > 15;
                    return (
                      <tr key={o.id} className={isLate ? 'bg-rose-50/50' : ''}>
                        <td className="p-3 font-semibold">{o.id}<span className="block text-slate-400 font-normal">{o.createdAt}</span></td>
                        <td className="p-3">{o.buyerName}<span className="block text-slate-500">{o.buyerAddress}</span></td>
                        <td className="p-3 font-medium">{o.merchant}</td>
                        <td className="p-3">{o.delivery}</td>
                        <td className="p-3 font-bold">{formatRp(o.total)}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full font-semibold ${
                            o.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {o.status}
                          </span>
                          {isLate && (
                            <span className="flex items-center gap-1 text-rose-600 font-bold mt-1">
                              <AlertTriangle className="w-3 h-3" /> Telat {o.minutesElapsed} mnt
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          {o.status !== 'Selesai' ? (
                            <button
                              onClick={() => updateOrderStatus(o.id, 'Selesai')}
                              className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                            >
                              Tandai Selesai
                            </button>
                          ) : (
                            <span className="text-slate-400">Tuntas</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verifikasi Warga */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600" /> Verifikasi Akun Warga per Blok
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="p-3">Nama Warga</th>
                    <th className="p-3">Blok & Rumah</th>
                    <th className="p-3">Peran</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="p-3 font-semibold">{u.name}</td>
                      <td className="p-3">{u.block} {u.houseNo}</td>
                      <td className="p-3">{u.role}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full font-semibold ${
                          u.status === 'Verified' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => toggleUserVerify(u.id)}
                          className="px-2.5 py-1 border border-slate-300 rounded-lg font-medium hover:bg-slate-50"
                        >
                          {u.status === 'Verified' ? 'Suspend' : 'Approve'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
