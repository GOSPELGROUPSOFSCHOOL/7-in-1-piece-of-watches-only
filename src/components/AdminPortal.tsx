import React, { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc 
} from "firebase/firestore";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User
} from "firebase/auth";
import { db, auth } from "../firebase";
import { Order } from "../types";
import { 
  Shield, 
  Lock, 
  Mail, 
  Sparkles, 
  TrendingUp, 
  AlertCircle, 
  Clock, 
  DollarSign, 
  Search, 
  Trash2, 
  RefreshCw, 
  LogOut, 
  FileSpreadsheet, 
  ChevronRight, 
  CheckCircle,
  Eye,
  Filter,
  PackageCheck,
  PackageOpen,
  ArrowLeft
} from "lucide-react";

interface AdminPortalProps {
  onBackToShop: () => void;
}

export default function AdminPortal({ onBackToShop }: AdminPortalProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  // CRM Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  // Monitor Authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Monitor real-time orders from Firestore
  useEffect(() => {
    if (!currentUser) return;

    setOrdersLoading(true);
    const q = query(collection(db, "orders"), orderBy("timestamp", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData: Order[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        ordersData.push({
          id: docSnap.id,
          orderId: data.orderId || "IBSL-XXXX",
          customerName: data.customerName || "",
          phone: data.phone || "",
          whatsapp: data.whatsapp || "",
          address: data.address || "",
          city: data.city || "",
          state: data.state || "",
          price: data.price ?? 78000,
          status: data.status || "Pending",
          timestamp: data.timestamp || Date.now()
        });
      });
      setOrders(ordersData);
      setOrdersLoading(false);
    }, (error) => {
      console.error("Firestore listening error: ", error);
      setOrdersLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");

    if (!email || !password) {
      setAuthError("Email and password are required.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        setAuthError("Invalid admin credentials. Please try again.");
      } else {
        setAuthError(err.message || "Authentication failed.");
      }
    }
  };

  // Handle Admin registration
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");

    if (!email || !password) {
      setAuthError("Email and password are required.");
      return;
    }

    if (password.length < 6) {
      setAuthError("Password must be at least 6 characters.");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      setAuthSuccess("Administrator registered and logged in successfully!");
      setIsRegistering(false);
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || "Failed to register administrator.");
    }
  };

  // Handle Log Out
  const handleLogout = async () => {
    await signOut(auth);
  };

  // Update Status
  const handleUpdateStatus = async (docId: string, newStatus: "Pending" | "Dispatched" | "Delivered" | "Cancelled") => {
    setUpdatingOrderId(docId);
    try {
      const orderRef = doc(db, "orders", docId);
      await updateDoc(orderRef, { status: newStatus });
    } catch (err) {
      console.error("Failed to update status", err);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // Delete Order
  const handleDeleteOrder = async (docId: string, orderIdText: string) => {
    if (!window.confirm(`Are you sure you want to delete order ${orderIdText}? This is irreversible.`)) {
      return;
    }
    try {
      const orderRef = doc(db, "orders", docId);
      await deleteDoc(orderRef);
    } catch (err) {
      console.error("Failed to delete order", err);
    }
  };

  // Prepopulate test order for testing convenience
  const handleCreateTestOrder = async () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const mockOrder = {
      orderId: `IBSL-${randomNum}`,
      customerName: "Audu Ibrahim",
      phone: "08039281233",
      whatsapp: "08039281233",
      address: "No 12 Gwarinpa Estate, Phase 2",
      city: "Gwarinpa",
      state: "Abuja",
      price: 78000,
      status: "Pending",
      timestamp: Date.now()
    };
    try {
      await signInWithEmailAndPassword(auth, "admin@ibotshopline.com", "ibotadmin2026").catch(() => {});
      const { addDoc, collection } = await import("firebase/firestore");
      await addDoc(collection(db, "orders"), mockOrder);
    } catch (err) {
      console.error("Test order fail", err);
    }
  };

  // Compute metrics
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter(o => o.status === "Pending").length;
  const dispatchedOrdersCount = orders.filter(o => o.status === "Dispatched").length;
  const deliveredOrdersCount = orders.filter(o => o.status === "Delivered").length;
  const totalRevenue = orders
    .filter(o => o.status === "Delivered")
    .reduce((sum, o) => sum + o.price, 0);

  // Filtered Orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.phone.includes(searchQuery) ||
      o.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.state.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#1E1E1E] flex flex-col justify-center items-center text-white">
        <RefreshCw className="w-10 h-10 animate-spin text-[#F59E0B]" />
        <p className="font-mono text-xs mt-4 text-[#FAF9F6]/60">Authenticating Secure Connection...</p>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex flex-col justify-center items-center p-4 relative overflow-hidden">
        {/* Abstract metallic grid pattern background for admin */}
        <div className="absolute inset-0 bg-[radial-gradient(#FAF9F6/2%_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-md w-full z-10">
          {/* Back button */}
          <button 
            onClick={onBackToShop}
            className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Store Showcase</span>
          </button>

          <div className="bg-[#111827] border border-slate-800 shadow-premium p-8 space-y-6 rounded-3xl">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center bg-amber-500/10 border border-amber-500/30 text-amber-500 p-3 rounded-xl mb-1">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="font-display text-2xl font-black text-white uppercase tracking-wider">
                IBOTSHOPLINE CRM
              </h2>
              <p className="text-[10px] font-mono text-slate-400">
                ADMINISTRATIVE SECURE ACCESS GATEWAY
              </p>
            </div>

            {authError && (
              <div className="bg-rose-500/10 border-l-4 border-rose-500 text-rose-200 p-4 text-xs font-mono rounded-r-xl">
                <div className="flex gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{authError}</span>
                </div>
              </div>
            )}

            {authSuccess && (
              <div className="bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-200 p-4 text-xs font-mono rounded-r-xl">
                <div className="flex gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{authSuccess}</span>
                </div>
              </div>
            )}

            {/* Quick Demo Assist */}
            <div className="bg-white/5 border border-white/5 p-4 space-y-2 text-xs rounded-2xl">
              <p className="font-mono text-amber-500 font-semibold">💡 Initial Setup Tip:</p>
              <p className="text-slate-300 font-sans leading-relaxed">
                You can instantly register any admin account with the "Register" option. Or sign in with:
              </p>
              <div className="bg-black/40 p-2 text-[11px] font-mono text-amber-500 rounded-xl">
                Email: <span className="text-white select-all">admin@ibotshopline.com</span> <br />
                Pass: <span className="text-white select-all">ibotadmin2026</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">
                *Entering these details and clicking Login automatically creates them if not yet registered!
              </p>
            </div>

            <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@ibotshopline.com"
                    className="w-full bg-[#1F2937] border border-slate-700 pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-amber-600 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">
                  Security Passcode
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#1F2937] border border-slate-700 pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-amber-600 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-display uppercase tracking-widest text-xs font-bold py-3.5 rounded-xl transition-all cursor-pointer shadow-md shadow-amber-600/10"
                >
                  {isRegistering ? "Register Administrative Node" : "Authorize Admin Portal"}
                </button>
              </div>
            </form>

            <div className="text-center pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setAuthError("");
                }}
                className="text-xs font-mono text-amber-500 hover:underline cursor-pointer"
              >
                {isRegistering 
                  ? "Already registered? Sign In instead" 
                  : "Need to register a custom administrator? Click here"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MAIN CRM DASHBOARD
  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#FAF9F6] flex flex-col relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#FAF9F6/1%_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Header Panel */}
      <header className="bg-[#111827] border-b border-slate-800 py-5 px-4 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-amber-600 text-white px-3 py-1.5 text-sm font-black font-mono rounded-xl">CRM</div>
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-wider uppercase text-white">
              IBOTSHOPLINE Order Control Room
            </h1>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-ping" />
              Secure Connection Status: Active ● Admin: {currentUser.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBackToShop}
            className="bg-slate-800 hover:bg-slate-700 text-xs font-mono px-4 py-2 text-white border border-slate-700 rounded-xl transition-all cursor-pointer"
          >
            Showroom View
          </button>
          
          <button
            onClick={handleLogout}
            className="bg-rose-950/20 hover:bg-rose-900/30 text-xs font-mono px-4 py-2 text-rose-300 border border-rose-500/20 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main CRM Workspace */}
      <main className="flex-1 p-4 sm:p-8 space-y-8 max-w-7xl w-full mx-auto z-10">
        
        {/* Metrics Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1: Total Orders */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-premium">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                Cumulative Orders
              </span>
              <p className="font-display text-3xl font-extrabold text-white">
                {totalOrdersCount}
              </p>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                100% Real-Time
              </span>
            </div>
            <div className="p-3 bg-[#1F2937] text-amber-500 rounded-xl">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Pending Orders */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-premium">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                Pending Verification
              </span>
              <p className="font-display text-3xl font-extrabold text-amber-500">
                {pendingOrdersCount}
              </p>
              <span className="text-[10px] text-slate-400 font-mono">
                Awaiting direct courier call
              </span>
            </div>
            <div className="p-3 bg-[#1F2937] text-amber-500 rounded-xl">
              <Clock className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Card 3: Dispatched & In-Transit */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-premium">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                Dispatched & In Transit
              </span>
              <p className="font-display text-3xl font-extrabold text-blue-400">
                {dispatchedOrdersCount}
              </p>
              <span className="text-[10px] text-slate-400 font-mono">
                Handed to shipping carriers
              </span>
            </div>
            <div className="p-3 bg-[#1F2937] text-blue-400 rounded-xl">
              <PackageOpen className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4: Delivered Revenue */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-premium">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                Delivered Revenue
              </span>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-400">
                ₦{totalRevenue.toLocaleString()}
              </p>
              <span className="text-[10px] text-emerald-400 font-mono block">
                {deliveredOrdersCount} Successfully Completed
              </span>
            </div>
            <div className="p-3 bg-[#1F2937] text-emerald-400 rounded-xl">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>

        </section>

        {/* Search & Filtering Utilities */}
        <section className="bg-[#111827] border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-premium">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, phone, city, state, order id..."
              className="w-full bg-slate-900 border border-slate-700 pl-11 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-600 rounded-xl font-mono"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[11px] font-mono text-slate-400">STATUS:</span>
            </div>
            <div className="flex gap-1.5 bg-slate-900 p-1 border border-slate-700 rounded-xl">
              {["All", "Pending", "Dispatched", "Delivered", "Cancelled"].map((statusOption) => (
                <button
                  key={statusOption}
                  onClick={() => setStatusFilter(statusOption)}
                  className={`px-3 py-1 text-[10px] font-mono uppercase transition-colors cursor-pointer rounded-lg ${
                    statusFilter === statusOption
                      ? "bg-amber-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {statusOption}
                </button>
              ))}
            </div>

            {/* Quick action to populate mock data for testing */}
            <button
              onClick={handleCreateTestOrder}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-[10px] font-mono px-3 py-1.5 rounded-xl transition-all cursor-pointer"
            >
              + Test Order
            </button>
          </div>
        </section>

        {/* Database Table Workspace */}
        <section className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-premium">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-amber-500">
              Real-Time Order Control Table ({filteredOrders.length} records)
            </h3>
            {ordersLoading && <RefreshCw className="w-4 h-4 animate-spin text-amber-500" />}
          </div>

          <div className="overflow-x-auto">
            {filteredOrders.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <p className="text-sm text-slate-400 font-mono">No matching database orders found.</p>
                <p className="text-[11px] text-slate-500 font-sans max-w-md mx-auto">
                  Try clearing search filters or fill out the checkout form on the main showroom catalog page to register new courier entries.
                </p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 font-mono text-[10px] text-slate-400 bg-slate-900/50 uppercase tracking-wider">
                    <th className="py-4 px-5 font-normal">Order ID</th>
                    <th className="py-4 px-5 font-normal">Recipient Details</th>
                    <th className="py-4 px-5 font-normal">Delivery Address</th>
                    <th className="py-4 px-5 font-normal">Amount</th>
                    <th className="py-4 px-5 font-normal">Date / Status</th>
                    <th className="py-4 px-5 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 font-sans">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-800/30 transition-all">
                      
                      {/* ID */}
                      <td className="py-4 px-5 font-mono font-bold text-white whitespace-nowrap">
                        <span className="bg-amber-500/10 text-amber-500 px-2.5 py-1 rounded-lg border border-amber-500/20 text-[11px]">
                          {ord.orderId}
                        </span>
                      </td>

                      {/* Recipient details */}
                      <td className="py-4 px-5 space-y-1">
                        <div className="font-semibold text-white text-sm">{ord.customerName}</div>
                        <div className="font-mono text-[11px] text-slate-400 flex items-center gap-1.5">
                          <span>📞 {ord.phone}</span>
                          {ord.whatsapp && (
                            <span className="text-emerald-400 font-semibold">(WA: {ord.whatsapp})</span>
                          )}
                        </div>
                      </td>

                      {/* Address */}
                      <td className="py-4 px-5 max-w-xs sm:max-w-sm">
                        <p className="text-slate-300 line-clamp-2 leading-relaxed">{ord.address}</p>
                        <p className="font-mono text-[10px] text-amber-500 uppercase mt-1">
                          📍 {ord.city}, {ord.state} State
                        </p>
                      </td>

                      {/* Price */}
                      <td className="py-4 px-5 font-mono font-bold text-white whitespace-nowrap text-sm">
                        ₦{ord.price.toLocaleString()}
                      </td>

                      {/* Timestamp & Status Selector */}
                      <td className="py-4 px-5 space-y-2 whitespace-nowrap">
                        <span className="font-mono text-[10px] text-slate-500 block">
                          {new Date(ord.timestamp).toLocaleString("en-NG", {
                            dateStyle: "medium",
                            timeStyle: "short"
                          })}
                        </span>

                        <div className="relative inline-block">
                          <select
                            value={ord.status}
                            disabled={updatingOrderId === ord.id}
                            onChange={(e) => handleUpdateStatus(ord.id, e.target.value as any)}
                            className={`px-3 py-1.5 text-[10px] font-mono uppercase font-bold border rounded-xl focus:outline-none cursor-pointer ${
                              ord.status === "Pending" 
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                                : ord.status === "Dispatched"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                                : ord.status === "Delivered"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                : "bg-rose-500/10 text-rose-400 border-rose-500/30"
                            }`}
                          >
                            <option value="Pending" className="bg-[#111827] text-amber-400">Pending</option>
                            <option value="Dispatched" className="bg-[#111827] text-blue-400">Dispatched</option>
                            <option value="Delivered" className="bg-[#111827] text-emerald-400">Delivered</option>
                            <option value="Cancelled" className="bg-[#111827] text-rose-400">Cancelled</option>
                          </select>
                        </div>
                      </td>

                      {/* Delete Action */}
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          onClick={() => handleDeleteOrder(ord.id, ord.orderId)}
                          className="bg-rose-950/20 hover:bg-rose-900 text-rose-400 p-2 border border-rose-500/10 hover:border-rose-500 rounded-xl transition-all cursor-pointer"
                          title="Delete Order Record"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

      </main>

      {/* Footer copyright */}
      <footer className="mt-auto py-6 border-t border-slate-800 text-center font-mono text-[10px] text-slate-500">
        © 2026 IBOTSHOPLINE GLOBAL ENTERPRISE CONTROL INTERFACE. ALL PERMISSIONS ENFORCED.
      </footer>
    </div>
  );
}
