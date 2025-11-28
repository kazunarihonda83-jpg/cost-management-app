import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

// 型定義
interface Ingredient {
  id: string;
  name: string;
  unitPrice: number;
  unit: string;
  currentStock: number;
  minimumStock: number;
  category: string;
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  sellingPrice: number;
  ingredients: { ingredientId: string; quantity: number }[];
  cost: number;
  costRate: number;
  targetCostRate: number;
}

interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success';
  message: string;
}

interface SalesRecord {
  id: string;
  menuId: string;
  quantity: number;
  totalRevenue: number;
  timestamp: Date;
  timeSlot: 'morning' | 'lunch' | 'dinner' | 'late';
}

interface DailySales {
  date: string;
  revenue: number;
  costRate: number;
  profit: number;
  orderCount: number;
}

interface Supplier {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  rating: number;
  qualityScore: number;
  deliveryScore: number;
  priceScore: number;
}

interface SupplierPrice {
  supplierId: string;
  ingredientId: string;
  price: number;
  unit: string;
  minimumOrder: number;
  leadTime: number;
}

type ExportType = 'sales' | 'inventory' | 'menus' | 'suppliers' | 'all';

interface PurchaseOrder {
  id: string;
  ingredientId: string;
  supplierId: string;
  quantity: number;
  orderDate: Date;
  expectedDeliveryDate: Date;
  status: 'pending' | 'ordered' | 'delivered' | 'cancelled';
  totalCost: number;
}

interface ConsumptionRate {
  ingredientId: string;
  dailyAverage: number;
  weeklyAverage: number;
  trend: 'increasing' | 'stable' | 'decreasing';
}

interface Recipe {
  id: string;
  menuId: string;
  steps: RecipeStep[];
  prepTime: number;
  cookTime: number;
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;
  tips: string;
  variations: RecipeVariation[];
}

interface RecipeStep {
  id: string;
  order: number;
  description: string;
  duration: number;
}

interface RecipeVariation {
  id: string;
  name: string;
  description: string;
  ingredientChanges: { ingredientId: string; quantity: number }[];
}

interface Staff {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff' | 'viewer';
  assignedMenus: string[];
  createdAt: Date;
  lastLogin?: Date;
}

interface ActivityLog {
  id: string;
  staffId: string;
  action: string;
  timestamp: Date;
  details: string;
}

interface RestaurantSettings {
  name: string;
  email: string;
  phone: string;
  address: string;
  contactPerson: string;
  emailjsServiceId: string;
  emailjsTemplateId: string;
  emailjsPublicKey: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'sales' | 'suppliers' | 'ingredients' | 'menus' | 'recipes' | 'staff' | 'simulator' | 'orders' | 'export' | 'alerts' | 'settings'>('dashboard');
  
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: '1', name: 'トマト', unitPrice: 300, unit: 'kg', currentStock: 20, minimumStock: 5, category: '野菜' },
    { id: '2', name: 'チーズ', unitPrice: 1500, unit: 'kg', currentStock: 10, minimumStock: 3, category: '乳製品' },
    { id: '3', name: '牛肉', unitPrice: 3500, unit: 'kg', currentStock: 15, minimumStock: 5, category: '肉類' },
    { id: '4', name: 'レタス', unitPrice: 200, unit: 'kg', currentStock: 2, minimumStock: 5, category: '野菜' },
  ]);
  
  const [menus, setMenus] = useState<MenuItem[]>([
    { 
      id: '1', 
      name: 'マルゲリータピザ', 
      category: 'メイン',
      sellingPrice: 1500,
      ingredients: [
        { ingredientId: '1', quantity: 0.15 },
        { ingredientId: '2', quantity: 0.12 }
      ],
      cost: 225,
      costRate: 15.0,
      targetCostRate: 28
    },
    { 
      id: '2', 
      name: 'リブアイステーキ', 
      category: 'メイン',
      sellingPrice: 3800,
      ingredients: [
        { ingredientId: '3', quantity: 0.25 },
        { ingredientId: '4', quantity: 0.05 }
      ],
      cost: 885,
      costRate: 23.3,
      targetCostRate: 32
    },
    { 
      id: '3', 
      name: 'シーザーサラダ', 
      category: '前菜',
      sellingPrice: 850,
      ingredients: [
        { ingredientId: '4', quantity: 0.15 },
        { ingredientId: '2', quantity: 0.03 }
      ],
      cost: 75,
      costRate: 8.8,
      targetCostRate: 25
    },
  ]);

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { 
      id: '1', 
      name: '山田食品', 
      contact: '山田太郎', 
      phone: '03-1234-5678',
      email: 'yamada@example.com',
      rating: 4.5,
      qualityScore: 5,
      deliveryScore: 4,
      priceScore: 4
    },
    { 
      id: '2', 
      name: '田中商事', 
      contact: '田中花子', 
      phone: '03-2345-6789',
      email: 'tanaka@example.com',
      rating: 4.0,
      qualityScore: 4,
      deliveryScore: 4,
      priceScore: 4
    },
  ]);

  const [supplierPrices, setSupplierPrices] = useState<SupplierPrice[]>([
    { supplierId: '1', ingredientId: '1', price: 280, unit: 'kg', minimumOrder: 5, leadTime: 2 },
    { supplierId: '2', ingredientId: '1', price: 300, unit: 'kg', minimumOrder: 3, leadTime: 1 },
    { supplierId: '1', ingredientId: '2', price: 1450, unit: 'kg', minimumOrder: 2, leadTime: 3 },
    { supplierId: '1', ingredientId: '3', price: 3400, unit: 'kg', minimumOrder: 5, leadTime: 2 },
  ]);

  const [salesRecords, setSalesRecords] = useState<SalesRecord[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  
  const [staff, setStaff] = useState<Staff[]>([
    {
      id: '1',
      name: '管理者',
      email: 'admin@restaurant.com',
      role: 'admin',
      assignedMenus: [],
      createdAt: new Date(),
    }
  ]);

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  const [restaurantSettings, setRestaurantSettings] = useState<RestaurantSettings>(() => {
    const saved = localStorage.getItem('restaurantSettings');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      name: 'レストラン サンプル',
      email: 'order@restaurant.com',
      phone: '03-1234-5678',
      address: '東京都渋谷区...',
      contactPerson: '山田太郎',
      emailjsServiceId: '',
      emailjsTemplateId: '',
      emailjsPublicKey: ''
    };
  });

  const [newIngredient, setNewIngredient] = useState({
    name: '',
    unitPrice: 0,
    unit: 'kg',
    currentStock: 0,
    minimumStock: 0,
    category: '野菜'
  });

  const [showIngredientForm, setShowIngredientForm] = useState(false);
  const [simulatorMenu, setSimulatorMenu] = useState('');
  const [simulatorPrice, setSimulatorPrice] = useState(0);

  const [showSupplierForm, setShowSupplierForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contact: '',
    phone: '',
    email: '',
    qualityScore: 3,
    deliveryScore: 3,
    priceScore: 3
  });

  const [showSalesForm, setShowSalesForm] = useState(false);
  const [newSalesRecord, setNewSalesRecord] = useState({
    menuId: '',
    quantity: 1,
    timeSlot: 'lunch' as 'morning' | 'lunch' | 'dinner' | 'late'
  });

  const [editingSalesId, setEditingSalesId] = useState<string | null>(null);
  const [editingSalesData, setEditingSalesData] = useState({
    menuId: '',
    quantity: 1,
    timeSlot: 'lunch' as 'morning' | 'lunch' | 'dinner' | 'late'
  });

  const [showOrderForm, setShowOrderForm] = useState(false);
  const [newOrder, setNewOrder] = useState({
    ingredientId: '',
    supplierId: '',
    quantity: 0
  });

  const [showRecipeForm, setShowRecipeForm] = useState(false);
  const [newRecipe, setNewRecipe] = useState({
    menuId: '',
    prepTime: 0,
    cookTime: 0,
    difficulty: 'easy' as 'easy' | 'medium' | 'hard',
    servings: 1,
    tips: ''
  });
  
  const [recipeSteps, setRecipeSteps] = useState<{ description: string; duration: number }[]>([
    { description: '', duration: 0 }
  ]);

  const [editingMenuId, setEditingMenuId] = useState<string | null>(null);
  const [menuIngredients, setMenuIngredients] = useState<{ ingredientId: string; quantity: number }[]>([]);

  const [showStaffForm, setShowStaffForm] = useState(false);
  const [newStaff, setNewStaff] = useState({
    name: '',
    email: '',
    role: 'staff' as 'admin' | 'staff' | 'viewer',
    assignedMenus: [] as string[]
  });

  const [viewingRecipeId, setViewingRecipeId] = useState<string | null>(null);
  
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [newMenu, setNewMenu] = useState({
    name: '',
    category: '',
    sellingPrice: 0,
    targetCostRate: 30
  });
  
  const [selectedIngredient, setSelectedIngredient] = useState('');
  const [ingredientQuantity, setIngredientQuantity] = useState('');

  const alerts: Alert[] = [
    ...ingredients
      .filter(i => i.currentStock <= i.minimumStock)
      .map(i => ({
        id: `alert-${i.id}`,
        type: 'warning' as const,
        message: `${i.name}の在庫が不足しています（現在: ${i.currentStock}${i.unit}）`
      })),
    ...menus
      .filter(m => m.costRate > m.targetCostRate)
      .map(m => ({
        id: `alert-menu-${m.id}`,
        type: 'info' as const,
        message: `${m.name}の原価率が目標を超えています（${m.costRate.toFixed(1)}% > ${m.targetCostRate}%）`
      }))
  ];

  const addIngredient = () => {
    if (newIngredient.name && newIngredient.unitPrice > 0) {
      setIngredients([...ingredients, { id: Date.now().toString(), ...newIngredient }]);
      setNewIngredient({ name: '', unitPrice: 0, unit: 'kg', currentStock: 0, minimumStock: 0, category: '野菜' });
      setShowIngredientForm(false);
    }
  };

  const deleteIngredient = (id: string) => {
    if (window.confirm('この食材を削除しますか？')) {
      setIngredients(ingredients.filter(i => i.id !== id));
    }
  };

  const calculateSimulation = () => {
    const menu = menus.find(m => m.id === simulatorMenu);
    if (!menu || simulatorPrice <= 0) return null;
    
    const newCostRate = (menu.cost / simulatorPrice) * 100;
    const profitChange = (simulatorPrice - menu.cost) - (menu.sellingPrice - menu.cost);
    
    return {
      currentPrice: menu.sellingPrice,
      newPrice: simulatorPrice,
      currentCostRate: menu.costRate,
      newCostRate,
      profitChange
    };
  };

  const simulation = calculateSimulation();

  const calculateDailySales = (): DailySales[] => {
    const dailyMap = new Map<string, { revenue: number; cost: number; orderCount: number }>();
    
    salesRecords.forEach(record => {
      const dateStr = record.timestamp.toISOString().split('T')[0];
      const menu = menus.find(m => m.id === record.menuId);
      if (!menu) return;
      
      const existing = dailyMap.get(dateStr) || { revenue: 0, cost: 0, orderCount: 0 };
      dailyMap.set(dateStr, {
        revenue: existing.revenue + record.totalRevenue,
        cost: existing.cost + (menu.cost * record.quantity),
        orderCount: existing.orderCount + record.quantity
      });
    });
    
    return Array.from(dailyMap.entries())
      .map(([date, data]) => ({
        date,
        revenue: data.revenue,
        costRate: (data.cost / data.revenue) * 100,
        profit: data.revenue - data.cost,
        orderCount: data.orderCount
      }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30);
  };

  const calculateMenuRanking = () => {
    const menuSales = new Map<string, { quantity: number; revenue: number }>();
    
    salesRecords.forEach(record => {
      const existing = menuSales.get(record.menuId) || { quantity: 0, revenue: 0 };
      menuSales.set(record.menuId, {
        quantity: existing.quantity + record.quantity,
        revenue: existing.revenue + record.totalRevenue
      });
    });
    
    return Array.from(menuSales.entries())
      .map(([menuId, sales]) => {
        const menu = menus.find(m => m.id === menuId);
        return menu ? { menu, ...sales } : null;
      })
      .filter(item => item !== null)
      .sort((a, b) => b!.quantity - a!.quantity);
  };

  const exportData = (type: ExportType) => {
    let data = '';
    let filename = '';

    if (type === 'sales' || type === 'all') {
      data += 'Date,Menu,Quantity,Revenue,Cost Rate\n';
      salesRecords.forEach(record => {
        const menu = menus.find(m => m.id === record.menuId);
        if (menu) {
          data += `${record.timestamp.toLocaleDateString()},${menu.name},${record.quantity},${record.totalRevenue},${menu.costRate}\n`;
        }
      });
      filename = 'sales_export.csv';
    }

    if (type === 'inventory' || type === 'all') {
      if (data) data += '\n';
      data += 'Name,Unit Price,Unit,Current Stock,Minimum Stock,Category\n';
      ingredients.forEach(ing => {
        data += `${ing.name},${ing.unitPrice},${ing.unit},${ing.currentStock},${ing.minimumStock},${ing.category}\n`;
      });
      filename = type === 'all' ? 'all_data.csv' : 'inventory_export.csv';
    }

    if (type === 'menus' || type === 'all') {
      if (data) data += '\n';
      data += 'Name,Category,Selling Price,Cost,Cost Rate\n';
      menus.forEach(menu => {
        data += `${menu.name},${menu.category},${menu.sellingPrice},${menu.cost},${menu.costRate}\n`;
      });
      filename = type === 'all' ? 'all_data.csv' : 'menus_export.csv';
    }

    if (type === 'suppliers' || type === 'all') {
      if (data) data += '\n';
      data += 'Name,Contact,Phone,Email,Rating\n';
      suppliers.forEach(supplier => {
        data += `${supplier.name},${supplier.contact},${supplier.phone},${supplier.email},${supplier.rating}\n`;
      });
      filename = type === 'all' ? 'all_data.csv' : 'suppliers_export.csv';
    }

    const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const addSupplier = () => {
    if (newSupplier.name && newSupplier.contact) {
      const rating = (newSupplier.qualityScore + newSupplier.deliveryScore + newSupplier.priceScore) / 3;
      setSuppliers([...suppliers, {
        id: Date.now().toString(),
        ...newSupplier,
        rating
      }]);
      setNewSupplier({
        name: '',
        contact: '',
        phone: '',
        email: '',
        qualityScore: 3,
        deliveryScore: 3,
        priceScore: 3
      });
      setShowSupplierForm(false);
    }
  };

  const deleteSupplier = (id: string) => {
    if (window.confirm('この仕入先を削除しますか？')) {
      setSuppliers(suppliers.filter(s => s.id !== id));
    }
  };

  const addSalesRecord = () => {
    if (!newSalesRecord.menuId || newSalesRecord.quantity <= 0) return;
    
    const menu = menus.find(m => m.id === newSalesRecord.menuId);
    if (!menu) return;
    
    const record: SalesRecord = {
      id: Date.now().toString(),
      menuId: newSalesRecord.menuId,
      quantity: newSalesRecord.quantity,
      totalRevenue: menu.sellingPrice * newSalesRecord.quantity,
      timestamp: new Date(),
      timeSlot: newSalesRecord.timeSlot
    };
    
    setSalesRecords([record, ...salesRecords]);
    setNewSalesRecord({ menuId: '', quantity: 1, timeSlot: 'lunch' });
    setShowSalesForm(false);
  };

  const deleteSalesRecord = (id: string) => {
    if (window.confirm('この売上記録を削除しますか？')) {
      setSalesRecords(salesRecords.filter(r => r.id !== id));
    }
  };

  const startEditSalesRecord = (record: SalesRecord) => {
    setEditingSalesId(record.id);
    setEditingSalesData({
      menuId: record.menuId,
      quantity: record.quantity,
      timeSlot: record.timeSlot
    });
  };

  const saveEditSalesRecord = () => {
    if (!editingSalesId || !editingSalesData.menuId || editingSalesData.quantity <= 0) return;
    
    const menu = menus.find(m => m.id === editingSalesData.menuId);
    if (!menu) return;
    
    setSalesRecords(salesRecords.map(record => 
      record.id === editingSalesId 
        ? {
            ...record,
            menuId: editingSalesData.menuId,
            quantity: editingSalesData.quantity,
            totalRevenue: menu.sellingPrice * editingSalesData.quantity,
            timeSlot: editingSalesData.timeSlot
          }
        : record
    ));
    
    setEditingSalesId(null);
    setEditingSalesData({ menuId: '', quantity: 1, timeSlot: 'lunch' });
  };

  const calculateConsumptionRate = (ingredientId: string): ConsumptionRate => {
    const dailyUsage = new Map<string, number>();
    
    salesRecords.forEach(record => {
      const menu = menus.find(m => m.id === record.menuId);
      if (!menu) return;
      
      const menuIngredient = menu.ingredients.find(i => i.ingredientId === ingredientId);
      if (!menuIngredient) return;
      
      const dateStr = record.timestamp.toISOString().split('T')[0];
      const usage = dailyUsage.get(dateStr) || 0;
      dailyUsage.set(dateStr, usage + (menuIngredient.quantity * record.quantity));
    });

    const usageArray = Array.from(dailyUsage.values());
    const dailyAverage = usageArray.length > 0 ? usageArray.reduce((a, b) => a + b, 0) / usageArray.length : 0;
    const weeklyAverage = dailyAverage * 7;
    
    let trend: 'increasing' | 'stable' | 'decreasing' = 'stable';
    if (usageArray.length >= 2) {
      const recentAvg = usageArray.slice(-7).reduce((a, b) => a + b, 0) / Math.min(7, usageArray.slice(-7).length);
      const olderAvg = usageArray.slice(0, -7).reduce((a, b) => a + b, 0) / Math.max(1, usageArray.slice(0, -7).length);
      if (recentAvg > olderAvg * 1.1) trend = 'increasing';
      else if (recentAvg < olderAvg * 0.9) trend = 'decreasing';
    }

    return {
      ingredientId,
      dailyAverage,
      weeklyAverage,
      trend
    };
  };

  const getBestSupplier = (ingredientId: string): Supplier | null => {
    const prices = supplierPrices.filter(sp => sp.ingredientId === ingredientId);
    if (prices.length === 0) return null;
    
    const bestPrice = prices.reduce((best, current) => 
      current.price < best.price ? current : best
    );
    
    return suppliers.find(s => s.id === bestPrice.supplierId) || null;
  };

  const getOrderSuggestions = () => {
    return ingredients
      .filter(ing => ing.currentStock <= ing.minimumStock * 1.5)
      .map(ing => {
        const consumptionRate = calculateConsumptionRate(ing.id);
        const bestSupplier = getBestSupplier(ing.id);
        const daysUntilStockout = ing.currentStock / consumptionRate.dailyAverage;
        const suggestedQuantity = Math.ceil(consumptionRate.weeklyAverage * 2);
        
        return {
          ingredient: ing,
          consumptionRate,
          bestSupplier,
          daysUntilStockout,
          suggestedQuantity,
          urgency: daysUntilStockout < 3 ? 'high' : daysUntilStockout < 7 ? 'medium' : 'low'
        };
      })
      .sort((a, b) => a.daysUntilStockout - b.daysUntilStockout);
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  };

  const sendDesktopNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '🍽️',
        badge: '📦'
      });
    }
  };

  const sendOrderNotification = async (order: PurchaseOrder, ingredient: Ingredient, supplier: Supplier) => {
    const notificationTitle = `📦 発注完了: ${ingredient.name}`;
    const notificationBody = `${supplier.name}様へ ${order.quantity}${ingredient.unit} の発注を送信しました\n配達予定日: ${order.expectedDeliveryDate.toLocaleDateString('ja-JP')}`;
    
    sendDesktopNotification(notificationTitle, notificationBody);
    
    const emailContent = generateOrderEmail(order, ingredient, supplier);
    
    if (!restaurantSettings.emailjsServiceId || !restaurantSettings.emailjsTemplateId || !restaurantSettings.emailjsPublicKey) {
      console.warn('⚠️ EmailJS設定が未完了です。設定画面で設定してください。');
      alert('⚠️ EmailJS設定が未完了です。\n設定画面でEmailJSの情報を入力してください。');
      return;
    }
    
    try {
      const result = await emailjs.send(
        restaurantSettings.emailjsServiceId,
        restaurantSettings.emailjsTemplateId,
        {
          to_email: supplier.email,
          to_name: supplier.name,
          to_contact: supplier.contact,
          from_name: restaurantSettings.name,
          from_email: restaurantSettings.email,
          from_phone: restaurantSettings.phone,
          from_contact_person: restaurantSettings.contactPerson,
          order_id: order.id,
          order_date: order.orderDate.toLocaleDateString('ja-JP'),
          delivery_date: order.expectedDeliveryDate.toLocaleDateString('ja-JP'),
          ingredient_name: ingredient.name,
          quantity: order.quantity,
          unit: ingredient.unit,
          unit_price: supplierPrices.find(sp => sp.ingredientId === ingredient.id && sp.supplierId === supplier.id)?.price.toLocaleString() || '0',
          total_cost: order.totalCost.toLocaleString(),
          message: emailContent.body
        },
        restaurantSettings.emailjsPublicKey
      );
      
      console.log('✅ メール送信成功:', result);
      alert(`✅ ${supplier.name}へメールを送信しました！\n\n📧 送信先: ${supplier.email}\n🔔 デスクトップ通知も確認してください`);
    } catch (error) {
      console.error('❌ メール送信失敗:', error);
      alert(`❌ メール送信に失敗しました\n\nエラー: ${error}\n\nEmailJSの設定を確認してください。`);
      return;
    }
    
    const log: ActivityLog = {
      id: Date.now().toString(),
      staffId: '1',
      action: '発注通知送信',
      timestamp: new Date(),
      details: `${supplier.name}へ${ingredient.name} ${order.quantity}${ingredient.unit}を発注（メール送信完了）`
    };
    setActivityLogs([log, ...activityLogs]);
  };

  const generateOrderEmail = (order: PurchaseOrder, ingredient: Ingredient, supplier: Supplier) => {
    return {
      from: restaurantSettings.email,
      to: supplier.email,
      subject: `【発注依頼】${ingredient.name} ${order.quantity}${ingredient.unit}`,
      body: `
${supplier.name} ${supplier.contact}様

いつもお世話になっております。
下記の通り発注をお願いいたします。

━━━━━━━━━━━━━━━━━━━━
【発注内容】
━━━━━━━━━━━━━━━━━━━━

■ 発注番号: ${order.id}
■ 発注日: ${order.orderDate.toLocaleDateString('ja-JP')}
■ 配達希望日: ${order.expectedDeliveryDate.toLocaleDateString('ja-JP')}

【商品情報】
・商品名: ${ingredient.name}
・数量: ${order.quantity}${ingredient.unit}
・単価: ¥${supplierPrices.find(sp => sp.ingredientId === ingredient.id && sp.supplierId === supplier.id)?.price.toLocaleString()}
・合計金額: ¥${order.totalCost.toLocaleString()}

━━━━━━━━━━━━━━━━━━━━

配達確認後、受領のご連絡をさせていただきます。
ご不明な点がございましたら、お気軽にお問い合わせください。

よろしくお願いいたします。

━━━━━━━━━━━━━━━━━━━━
${restaurantSettings.name}
担当: ${restaurantSettings.contactPerson}
TEL: ${restaurantSettings.phone}
Email: ${restaurantSettings.email}
━━━━━━━━━━━━━━━━━━━━
      `.trim()
    };
  };

  const openMenuIngredientsEditor = (menuId: string) => {
    const menu = menus.find(m => m.id === menuId);
    if (menu) {
      setEditingMenuId(menuId);
      setMenuIngredients([...menu.ingredients]);
    }
  };

  const saveMenuIngredients = () => {
    if (!editingMenuId) return;
    
    setMenus(menus.map(menu => {
      if (menu.id !== editingMenuId) return menu;
      
      const cost = menuIngredients.reduce((total, mi) => {
        const ingredient = ingredients.find(i => i.id === mi.ingredientId);
        return total + (ingredient ? ingredient.unitPrice * mi.quantity : 0);
      }, 0);
      
      const costRate = (cost / menu.sellingPrice) * 100;
      
      return {
        ...menu,
        ingredients: menuIngredients,
        cost,
        costRate
      };
    }));
    
    setEditingMenuId(null);
    setMenuIngredients([]);
  };

  const addStaff = () => {
    if (!newStaff.name || !newStaff.email) return;
    
    const staff: Staff = {
      id: Date.now().toString(),
      name: newStaff.name,
      email: newStaff.email,
      role: newStaff.role,
      assignedMenus: newStaff.assignedMenus,
      createdAt: new Date()
    };
    
    setStaff(prevStaff => [...prevStaff, staff]);
    setNewStaff({
      name: '',
      email: '',
      role: 'staff',
      assignedMenus: []
    });
    setShowStaffForm(false);
  };

  const deleteStaff = (id: string) => {
    if (window.confirm('このスタッフを削除しますか？')) {
      setStaff(staff.filter(s => s.id !== id));
    }
  };

  const addMenuIngredient = () => {
    if (!selectedIngredient || !ingredientQuantity || Number(ingredientQuantity) <= 0) {
      alert('食材と使用量を入力してください');
      return;
    }
    setMenuIngredients([...menuIngredients, { ingredientId: selectedIngredient, quantity: Number(ingredientQuantity) }]);
    setSelectedIngredient('');
    setIngredientQuantity('');
  };

  const removeMenuIngredient = (index: number) => {
    setMenuIngredients(menuIngredients.filter((_, i) => i !== index));
  };

  const saveMenu = () => {
    if (!newMenu.name || !newMenu.category || newMenu.sellingPrice <= 0 || menuIngredients.length === 0) {
      alert('全ての項目を入力し、少なくとも1つの食材を追加してください');
      return;
    }

    const cost = menuIngredients.reduce((total, mi) => {
      const ingredient = ingredients.find(i => i.id === mi.ingredientId);
      return total + (ingredient ? ingredient.unitPrice * mi.quantity : 0);
    }, 0);

    const costRate = (cost / newMenu.sellingPrice) * 100;

    const menu: MenuItem = {
      id: editingMenuId || Date.now().toString(),
      name: newMenu.name,
      category: newMenu.category,
      sellingPrice: newMenu.sellingPrice,
      ingredients: menuIngredients,
      cost,
      costRate,
      targetCostRate: newMenu.targetCostRate
    };

    if (editingMenuId) {
      setMenus(menus.map(m => m.id === editingMenuId ? menu : m));
    } else {
      setMenus([...menus, menu]);
    }

    setNewMenu({ name: '', category: '', sellingPrice: 0, targetCostRate: 30 });
    setMenuIngredients([]);
    setEditingMenuId(null);
    setShowMenuForm(false);
    alert(editingMenuId ? 'メニューが更新されました！' : 'メニューが登録されました！');
  };

  const editMenu = (id: string) => {
    const menu = menus.find(m => m.id === id);
    if (menu) {
      setEditingMenuId(id);
      setNewMenu({
        name: menu.name,
        category: menu.category,
        sellingPrice: menu.sellingPrice,
        targetCostRate: menu.targetCostRate
      });
      setMenuIngredients([...menu.ingredients]);
      setShowMenuForm(true);
    }
  };

  const deleteMenu = (id: string) => {
    if (window.confirm('このメニューを削除しますか？')) {
      setMenus(menus.filter(m => m.id !== id));
    }
  };

  const addRecipe = () => {
    if (!newRecipe.menuId) {
      alert('メニューを選択してください');
      return;
    }

    const recipe: Recipe = {
      id: Date.now().toString(),
      menuId: newRecipe.menuId,
      steps: recipeSteps
        .filter(step => step.description.trim() !== '')
        .map((step, index) => ({
          id: `step-${Date.now()}-${index}`,
          order: index + 1,
          description: step.description,
          duration: step.duration
        })),
      prepTime: newRecipe.prepTime,
      cookTime: newRecipe.cookTime,
      difficulty: newRecipe.difficulty,
      servings: newRecipe.servings,
      tips: newRecipe.tips,
      variations: []
    };

    setRecipes([...recipes, recipe]);
    setNewRecipe({ menuId: '', prepTime: 0, cookTime: 0, difficulty: 'easy', servings: 1, tips: '' });
    setRecipeSteps([{ description: '', duration: 0 }]);
    setShowRecipeForm(false);
    alert('レシピが登録されました！');
  };

  const deleteRecipe = (id: string) => {
    if (window.confirm('このレシピを削除しますか？')) {
      setRecipes(recipes.filter(r => r.id !== id));
    }
  };

  const addRecipeStep = () => {
    setRecipeSteps([...recipeSteps, { description: '', duration: 0 }]);
  };

  const updateRecipeStep = (index: number, field: 'description' | 'duration', value: string | number) => {
    const updated = [...recipeSteps];
    updated[index] = { ...updated[index], [field]: value };
    setRecipeSteps(updated);
  };

  const removeRecipeStep = (index: number) => {
    if (recipeSteps.length > 1) {
      setRecipeSteps(recipeSteps.filter((_, i) => i !== index));
    }
  };

  const createOrder = () => {
    if (!newOrder.ingredientId || !newOrder.supplierId || newOrder.quantity <= 0) {
      alert('全ての項目を入力してください');
      return;
    }

    const ingredient = ingredients.find(i => i.id === newOrder.ingredientId);
    const supplier = suppliers.find(s => s.id === newOrder.supplierId);
    const supplierPrice = supplierPrices.find(
      sp => sp.ingredientId === newOrder.ingredientId && sp.supplierId === newOrder.supplierId
    );

    if (!ingredient || !supplier || !supplierPrice) {
      alert('食材または仕入先の情報が見つかりません');
      return;
    }

    const order: PurchaseOrder = {
      id: Date.now().toString(),
      ingredientId: newOrder.ingredientId,
      supplierId: newOrder.supplierId,
      quantity: newOrder.quantity,
      orderDate: new Date(),
      expectedDeliveryDate: new Date(Date.now() + supplierPrice.leadTime * 24 * 60 * 60 * 1000),
      status: 'ordered',
      totalCost: newOrder.quantity * supplierPrice.price
    };

    setPurchaseOrders([...purchaseOrders, order]);
    sendOrderNotification(order, ingredient, supplier);

    // 在庫を更新
    setIngredients(ingredients.map(ing =>
      ing.id === ingredient.id
        ? { ...ing, currentStock: ing.currentStock + newOrder.quantity }
        : ing
    ));

    setNewOrder({ ingredientId: '', supplierId: '', quantity: 0 });
    setShowOrderForm(false);
    alert(`発注が完了しました！\n合計金額: ¥${order.totalCost.toLocaleString()}`);
  };

  const updateOrderStatus = (orderId: string, status: PurchaseOrder['status']) => {
    setPurchaseOrders(purchaseOrders.map(order => {
      if (order.id === orderId) {
        return { ...order, status };
      }
      return order;
    }));
  };

  const saveSettings = () => {
    localStorage.setItem('restaurantSettings', JSON.stringify(restaurantSettings));
    alert('設定が保存されました！');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9' }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '1.5rem',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
              🍽️ 原価率管理システム
            </h1>
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
              飲食店経営を最適化するプロフェッショナルツール
            </p>
          </div>
          {alerts.length > 0 && (
            <button
              onClick={() => setActiveTab('alerts')}
              style={{
                position: 'relative',
                padding: '0.75rem 1.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '9999px',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600',
                backdropFilter: 'blur(10px)'
              }}
            >
              🔔 通知 ({alerts.length})
            </button>
          )}
        </div>
      </header>

      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '1.5rem', padding: '1.5rem' }}>
        <aside style={{ 
          width: '280px', 
          flexShrink: 0
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '1rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            position: 'sticky',
            top: '1.5rem'
          }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { id: 'dashboard', icon: '📊', label: 'ダッシュボード' },
                { id: 'sales', icon: '📈', label: '売上分析' },
                { id: 'suppliers', icon: '🏪', label: '仕入先管理' },
                { id: 'ingredients', icon: '🛒', label: '食材管理' },
                { id: 'menus', icon: '🍽️', label: 'メニュー管理' },
                { id: 'recipes', icon: '📖', label: 'レシピ管理' },
                { id: 'staff', icon: '👥', label: 'スタッフ管理' },
                { id: 'orders', icon: '📦', label: '発注管理' },
                { id: 'simulator', icon: '💰', label: '価格シミュレーター' },
                { id: 'export', icon: '💾', label: 'データエクスポート' },
                { id: 'alerts', icon: '🔔', label: `アラート${alerts.length > 0 ? ` (${alerts.length})` : ''}` },
                { id: 'settings', icon: '⚙️', label: '設定' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '1rem',
                    backgroundColor: activeTab === tab.id ? '#ede9fe' : 'transparent',
                    color: activeTab === tab.id ? '#6b21a8' : '#475569',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: activeTab === tab.id ? '600' : '500',
                    fontSize: '0.938rem',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <span style={{ fontSize: '1.25rem' }}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main style={{ flex: 1 }}>
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
                ダッシュボード
              </h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  color: 'white'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>総売上</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    ¥{salesRecords.reduce((sum, r) => sum + r.totalRevenue, 0).toLocaleString()}
                  </div>
                </div>

                <div style={{ 
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  color: 'white'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>平均原価率</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {menus.length > 0 ? (menus.reduce((sum, m) => sum + m.costRate, 0) / menus.length).toFixed(1) : 0}%
                  </div>
                </div>

                <div style={{ 
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  color: 'white'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>登録メニュー</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {menus.length}品
                  </div>
                </div>

                <div style={{ 
                  background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  color: 'white'
                }}>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>在庫アラート</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {ingredients.filter(i => i.currentStock <= i.minimumStock).length}件
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', color: '#1e293b' }}>
                    🏆 人気メニューランキング
                  </h3>
                  {calculateMenuRanking().slice(0, 5).map((item, index) => (
                    <div key={item!.menu.id} style={{ 
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '1rem',
                      backgroundColor: index % 2 === 0 ? '#f8fafc' : 'white',
                      borderRadius: '0.5rem',
                      marginBottom: '0.5rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ 
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          color: index === 0 ? '#f59e0b' : index === 1 ? '#94a3b8' : index === 2 ? '#cd7f32' : '#64748b'
                        }}>
                          {index + 1}
                        </span>
                        <div>
                          <div style={{ fontWeight: '600', color: '#1e293b' }}>{item!.menu.name}</div>
                          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                            原価率: {item!.menu.costRate.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#667eea' }}>
                          {item!.quantity}食
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                          ¥{item!.revenue.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', color: '#1e293b' }}>
                    ⚠️ 在庫アラート
                  </h3>
                  {ingredients
                    .filter(i => i.currentStock <= i.minimumStock)
                    .slice(0, 5)
                    .map(ing => (
                      <div key={ing.id} style={{
                        padding: '1rem',
                        backgroundColor: '#fef2f2',
                        border: '2px solid #fecaca',
                        borderRadius: '0.5rem',
                        marginBottom: '0.75rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontWeight: '600', color: '#dc2626' }}>{ing.name}</div>
                            <div style={{ fontSize: '0.875rem', color: '#991b1b' }}>
                              現在: {ing.currentStock}{ing.unit} / 最小: {ing.minimumStock}{ing.unit}
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveTab('orders')}
                            style={{
                              padding: '0.5rem 1rem',
                              backgroundColor: '#dc2626',
                              color: 'white',
                              border: 'none',
                              borderRadius: '0.5rem',
                              cursor: 'pointer',
                              fontSize: '0.875rem',
                              fontWeight: '600'
                            }}
                          >
                            発注
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Sales Tab */}
          {activeTab === 'sales' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>
                  📈 売上分析
                </h2>
                <button
                  onClick={() => setShowSalesForm(true)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.938rem'
                  }}
                >
                  ➕ 売上記録を追加
                </button>
              </div>

              {showSalesForm && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000
                }}>
                  <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '1rem',
                    width: '90%',
                    maxWidth: '500px',
                    maxHeight: '90vh',
                    overflow: 'auto'
                  }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>売上記録を追加</h3>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>メニュー</label>
                      <select
                        value={newSalesRecord.menuId}
                        onChange={(e) => setNewSalesRecord({...newSalesRecord, menuId: e.target.value})}
                        style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                      >
                        <option value="">選択してください</option>
                        {menus.map(menu => (
                          <option key={menu.id} value={menu.id}>{menu.name}</option>
                        ))}
                      </select>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>販売数量</label>
                      <input
                        type="number"
                        value={newSalesRecord.quantity}
                        onChange={(e) => setNewSalesRecord({...newSalesRecord, quantity: parseInt(e.target.value) || 0})}
                        style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                      />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>時間帯</label>
                      <select
                        value={newSalesRecord.timeSlot}
                        onChange={(e) => setNewSalesRecord({...newSalesRecord, timeSlot: e.target.value as any})}
                        style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                      >
                        <option value="morning">朝 (7:00-11:00)</option>
                        <option value="lunch">昼 (11:00-15:00)</option>
                        <option value="dinner">夜 (17:00-22:00)</option>
                        <option value="late">深夜 (22:00-)</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button
                        onClick={addSalesRecord}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        追加
                      </button>
                      <button
                        onClick={() => setShowSalesForm(false)}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          backgroundColor: '#e2e8f0',
                          color: '#475569',
                          border: 'none',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>売上記録一覧</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>日時</th>
                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>メニュー</th>
                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>数量</th>
                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>売上</th>
                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>時間帯</th>
                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {salesRecords.map(record => {
                        const menu = menus.find(m => m.id === record.menuId);
                        const isEditing = editingSalesId === record.id;
                        
                        return (
                          <tr key={record.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                            <td style={{ padding: '1rem' }}>
                              {record.timestamp.toLocaleDateString('ja-JP')}
                            </td>
                            <td style={{ padding: '1rem' }}>
                              {isEditing ? (
                                <select
                                  value={editingSalesData.menuId}
                                  onChange={(e) => setEditingSalesData({...editingSalesData, menuId: e.target.value})}
                                  style={{ width: '100%', padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem' }}
                                >
                                  {menus.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                                </select>
                              ) : (
                                menu?.name || '不明'
                              )}
                            </td>
                            <td style={{ padding: '1rem' }}>
                              {isEditing ? (
                                <input
                                  type="number"
                                  value={editingSalesData.quantity}
                                  onChange={(e) => setEditingSalesData({...editingSalesData, quantity: parseInt(e.target.value) || 0})}
                                  style={{ width: '80px', padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem' }}
                                />
                              ) : (
                                record.quantity
                              )}
                            </td>
                            <td style={{ padding: '1rem', fontWeight: '600', color: '#667eea' }}>
                              ¥{record.totalRevenue.toLocaleString()}
                            </td>
                            <td style={{ padding: '1rem' }}>
                              {isEditing ? (
                                <select
                                  value={editingSalesData.timeSlot}
                                  onChange={(e) => setEditingSalesData({...editingSalesData, timeSlot: e.target.value as any})}
                                  style={{ width: '100%', padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem' }}
                                >
                                  <option value="morning">朝</option>
                                  <option value="lunch">昼</option>
                                  <option value="dinner">夜</option>
                                  <option value="late">深夜</option>
                                </select>
                              ) : (
                                { morning: '朝', lunch: '昼', dinner: '夜', late: '深夜' }[record.timeSlot]
                              )}
                            </td>
                            <td style={{ padding: '1rem' }}>
                              {isEditing ? (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                  <button
                                    onClick={saveEditSalesRecord}
                                    style={{
                                      padding: '0.5rem 1rem',
                                      backgroundColor: '#10b981',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '0.25rem',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                  >
                                    保存
                                  </button>
                                  <button
                                    onClick={() => setEditingSalesId(null)}
                                    style={{
                                      padding: '0.5rem 1rem',
                                      backgroundColor: '#6b7280',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '0.25rem',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                  >
                                    キャンセル
                                  </button>
                                </div>
                              ) : (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                  <button
                                    onClick={() => startEditSalesRecord(record)}
                                    style={{
                                      padding: '0.5rem 1rem',
                                      backgroundColor: '#3b82f6',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '0.25rem',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                  >
                                    編集
                                  </button>
                                  <button
                                    onClick={() => deleteSalesRecord(record.id)}
                                    style={{
                                      padding: '0.5rem 1rem',
                                      backgroundColor: '#ef4444',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '0.25rem',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                  >
                                    削除
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>日別売上</h3>
                  {calculateDailySales().slice(-7).map(day => (
                    <div key={day.date} style={{
                      padding: '1rem',
                      backgroundColor: '#f8fafc',
                      borderRadius: '0.5rem',
                      marginBottom: '0.75rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '600' }}>{new Date(day.date).toLocaleDateString('ja-JP')}</span>
                        <span style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#667eea' }}>
                          ¥{day.revenue.toLocaleString()}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#64748b' }}>
                        <span>原価率: {day.costRate.toFixed(1)}%</span>
                        <span>利益: ¥{day.profit.toLocaleString()}</span>
                        <span>注文数: {day.orderCount}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>メニュー別売上</h3>
                  {calculateMenuRanking().map(item => (
                    <div key={item!.menu.id} style={{
                      padding: '1rem',
                      backgroundColor: '#f8fafc',
                      borderRadius: '0.5rem',
                      marginBottom: '0.75rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '600' }}>{item!.menu.name}</span>
                        <span style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#667eea' }}>
                          {item!.quantity}食
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#64748b' }}>
                        <span>売上: ¥{item!.revenue.toLocaleString()}</span>
                        <span>原価率: {item!.menu.costRate.toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Suppliers Tab */}
          {activeTab === 'suppliers' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>
                  🏪 仕入先管理
                </h2>
                <button
                  onClick={() => setShowSupplierForm(true)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.938rem'
                  }}
                >
                  ➕ 仕入先を追加
                </button>
              </div>

              {showSupplierForm && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000
                }}>
                  <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '1rem',
                    width: '90%',
                    maxWidth: '600px',
                    maxHeight: '90vh',
                    overflow: 'auto'
                  }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>仕入先を追加</h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>仕入先名</label>
                        <input
                          type="text"
                          value={newSupplier.name}
                          onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                          style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>担当者名</label>
                        <input
                          type="text"
                          value={newSupplier.contact}
                          onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})}
                          style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>電話番号</label>
                        <input
                          type="tel"
                          value={newSupplier.phone}
                          onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                          style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>メールアドレス</label>
                        <input
                          type="email"
                          value={newSupplier.email}
                          onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                          style={{ width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '0.5rem' }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ marginBottom: '1rem', fontWeight: '600' }}>評価 (1-5)</h4>
                      
                      <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>品質スコア: {newSupplier.qualityScore}</label>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={newSupplier.qualityScore}
                          onChange={(e) => setNewSupplier({...newSupplier, qualityScore: parseInt(e.target.value)})}
                          style={{ width: '100%' }}
                        />
                      </div>

                      <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>配送スコア: {newSupplier.deliveryScore}</label>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={newSupplier.deliveryScore}
                          onChange={(e) => setNewSupplier({...newSupplier, deliveryScore: parseInt(e.target.value)})}
                          style={{ width: '100%' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>価格スコア: {newSupplier.priceScore}</label>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={newSupplier.priceScore}
                          onChange={(e) => setNewSupplier({...newSupplier, priceScore: parseInt(e.target.value)})}
                          style={{ width: '100%' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button
                        onClick={addSupplier}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        追加
                      </button>
                      <button
                        onClick={() => setShowSupplierForm(false)}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          backgroundColor: '#e2e8f0',
                          color: '#475569',
                          border: 'none',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {suppliers.map(supplier => (
                  <div key={supplier.id} style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    position: 'relative'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                          {supplier.name}
                        </h3>
                        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                          担当: {supplier.contact}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        {[...Array(5)].map((_, i) => (
                          <span key={i} style={{ color: i < Math.round(supplier.rating) ? '#fbbf24' : '#e2e8f0', fontSize: '1.25rem' }}>
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1rem' }}>
                      <div>📞 {supplier.phone}</div>
                      <div>📧 {supplier.email}</div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>品質</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#667eea' }}>
                          {supplier.qualityScore}/5
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>配送</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#667eea' }}>
                          {supplier.deliveryScore}/5
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>価格</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#667eea' }}>
                          {supplier.priceScore}/5
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteSupplier(supplier.id)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: '#fee2e2',
                        color: '#dc2626',
                        border: '2px solid #fecaca',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.875rem'
                      }}
                    >
                      削除
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* Ingredients Tab */}
          {activeTab === 'ingredients' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>🥬 食材管理</h2>
                <button
                  onClick={() => setShowIngredientForm(!showIngredientForm)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {showIngredientForm ? 'キャンセル' : '+ 新規食材追加'}
                </button>
              </div>

              {showIngredientForm && (
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '1rem' }}>新規食材登録</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <input type="text" placeholder="食材名" value={newIngredient.name} onChange={(e) => setNewIngredient({...newIngredient, name: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="number" placeholder="単価（円）" value={newIngredient.unitPrice} onChange={(e) => setNewIngredient({...newIngredient, unitPrice: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="text" placeholder="単位（例: kg, L）" value={newIngredient.unit} onChange={(e) => setNewIngredient({...newIngredient, unit: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="number" placeholder="現在在庫" value={newIngredient.currentStock} onChange={(e) => setNewIngredient({...newIngredient, currentStock: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="number" placeholder="最低在庫量" value={newIngredient.minimumStock} onChange={(e) => setNewIngredient({...newIngredient, minimumStock: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <select value={newIngredient.category} onChange={(e) => setNewIngredient({...newIngredient, category: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="">カテゴリ選択</option>
                      <option value="野菜">野菜</option>
                      <option value="肉類">肉類</option>
                      <option value="魚介類">魚介類</option>
                      <option value="調味料">調味料</option>
                      <option value="その他">その他</option>
                    </select>
                  </div>
                  <button onClick={addIngredient} style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', width: '100%', fontWeight: '600' }}>
                    登録
                  </button>
                </div>
              )}

              <div style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ backgroundColor: '#f8fafc' }}>
                    <tr>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>食材名</th>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>カテゴリ</th>
                      <th style={{ padding: '1rem', textAlign: 'right', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>単価</th>
                      <th style={{ padding: '1rem', textAlign: 'right', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>在庫</th>
                      <th style={{ padding: '1rem', textAlign: 'right', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>最低在庫</th>
                      <th style={{ padding: '1rem', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>アクション</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ingredients.map((ingredient) => (
                      <tr key={ingredient.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '1rem' }}>{ingredient.name}</td>
                        <td style={{ padding: '1rem' }}>{ingredient.category}</td>
                        <td style={{ padding: '1rem', textAlign: 'right' }}>¥{ingredient.unitPrice.toLocaleString()}/{ingredient.unit}</td>
                        <td style={{ padding: '1rem', textAlign: 'right', color: ingredient.currentStock <= ingredient.minimumStock ? '#dc2626' : '#334155', fontWeight: ingredient.currentStock <= ingredient.minimumStock ? '600' : 'normal' }}>
                          {ingredient.currentStock} {ingredient.unit}
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'right' }}>{ingredient.minimumStock} {ingredient.unit}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button onClick={() => deleteIngredient(ingredient.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                            削除
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Menus Tab */}
          {activeTab === 'menus' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>🍽️ メニュー管理</h2>
                <button
                  onClick={() => { setShowMenuForm(!showMenuForm); setEditingMenuId(null); setMenuIngredients([]); }}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#f59e0b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {showMenuForm ? 'キャンセル' : '+ 新規メニュー追加'}
                </button>
              </div>

              {showMenuForm && (
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '1rem' }}>{editingMenuId ? 'メニュー編集' : '新規メニュー登録'}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                    <input type="text" placeholder="メニュー名" value={newMenu.name} onChange={(e) => setNewMenu({...newMenu, name: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="number" placeholder="販売価格（円）" value={newMenu.sellingPrice} onChange={(e) => setNewMenu({...newMenu, sellingPrice: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <select value={newMenu.category} onChange={(e) => setNewMenu({...newMenu, category: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="">カテゴリ選択</option>
                      <option value="前菜">前菜</option>
                      <option value="メイン">メイン</option>
                      <option value="デザート">デザート</option>
                      <option value="ドリンク">ドリンク</option>
                    </select>
                    <input type="number" placeholder="目標原価率（%）" value={newMenu.targetCostRate} onChange={(e) => setNewMenu({...newMenu, targetCostRate: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                  </div>

                  <h4 style={{ marginBottom: '1rem' }}>使用食材</h4>
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <select value={selectedIngredient} onChange={(e) => setSelectedIngredient(e.target.value)} style={{ flex: 1, padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                        <option value="">食材を選択</option>
                        {ingredients.map(ing => (
                          <option key={ing.id} value={ing.id}>{ing.name}</option>
                        ))}
                      </select>
                      <input type="number" placeholder="使用量" value={ingredientQuantity} onChange={(e) => setIngredientQuantity(e.target.value)} style={{ width: '150px', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                      <button onClick={addMenuIngredient} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                        追加
                      </button>
                    </div>

                    <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '0.5rem', minHeight: '100px' }}>
                      {menuIngredients.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#6b7280', margin: 0 }}>まだ食材が追加されていません</p>
                      ) : (
                        menuIngredients.map((mi, index) => {
                          const ingredient = ingredients.find(i => i.id === mi.ingredientId);
                          return (
                            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'white', marginBottom: '0.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                              <span>{ingredient?.name}: {mi.quantity} {ingredient?.unit}</span>
                              <button onClick={() => removeMenuIngredient(index)} style={{ padding: '0.5rem 1rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem' }}>
                                削除
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  <button onClick={saveMenu} style={{ padding: '0.75rem', backgroundColor: '#f59e0b', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', width: '100%', fontWeight: '600', fontSize: '1rem' }}>
                    {editingMenuId ? '更新' : '登録'}
                  </button>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {menus.map((menu) => (
                  <div key={menu.id} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: 'transform 0.2s, box-shadow 0.2s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                      <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{menu.name}</h3>
                      <span style={{ padding: '0.25rem 0.75rem', backgroundColor: '#f3f4f6', borderRadius: '1rem', fontSize: '0.75rem', color: '#6b7280' }}>
                        {menu.category}
                      </span>
                    </div>
                    <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>販売価格</span>
                        <strong style={{ fontSize: '1.125rem' }}>¥{menu.sellingPrice.toLocaleString()}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#6b7280' }}>原価</span>
                        <span>¥{menu.cost.toLocaleString()}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem', marginTop: '0.75rem' }}>
                        <span style={{ fontWeight: '600' }}>原価率</span>
                        <div>
                          <span style={{ color: menu.costRate > menu.targetCostRate ? '#dc2626' : '#10b981', fontWeight: 'bold', fontSize: '1.25rem' }}>
                            {menu.costRate.toFixed(1)}%
                          </span>
                          <span style={{ color: '#9ca3af', fontSize: '0.875rem', marginLeft: '0.5rem' }}>
                            (目標: {menu.targetCostRate}%)
                          </span>
                        </div>
                      </div>
                    </div>
                    <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1rem' }}>
                      <h4 style={{ fontSize: '0.875rem', marginBottom: '0.75rem', fontWeight: '600', color: '#374151' }}>使用食材</h4>
                      <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                        {menu.ingredients.map((mi) => {
                          const ingredient = ingredients.find(i => i.id === mi.ingredientId);
                          return (
                            <div key={mi.ingredientId} style={{ fontSize: '0.813rem', marginBottom: '0.5rem', color: '#6b7280', display: 'flex', justifyContent: 'space-between' }}>
                              <span>• {ingredient?.name}</span>
                              <span style={{ fontWeight: '500' }}>{mi.quantity} {ingredient?.unit}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                      <button onClick={() => editMenu(menu.id)} style={{ flex: 1, padding: '0.625rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                        編集
                      </button>
                      <button onClick={() => deleteMenu(menu.id)} style={{ flex: 1, padding: '0.625rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                        削除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recipes Tab */}
          {activeTab === 'recipes' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>📖 レシピ管理</h2>
                <button
                  onClick={() => setShowRecipeForm(!showRecipeForm)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#8b5cf6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {showRecipeForm ? 'キャンセル' : '+ 新規レシピ追加'}
                </button>
              </div>

              {showRecipeForm && (
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '1rem' }}>新規レシピ登録</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                    <select value={newRecipe.menuId} onChange={(e) => setNewRecipe({...newRecipe, menuId: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="">メニューを選択</option>
                      {menus.map(menu => (
                        <option key={menu.id} value={menu.id}>{menu.name}</option>
                      ))}
                    </select>
                    <select value={newRecipe.difficulty} onChange={(e) => setNewRecipe({...newRecipe, difficulty: e.target.value as 'easy' | 'medium' | 'hard'})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="easy">簡単</option>
                      <option value="medium">普通</option>
                      <option value="hard">難しい</option>
                    </select>
                    <input type="number" placeholder="準備時間（分）" value={newRecipe.prepTime} onChange={(e) => setNewRecipe({...newRecipe, prepTime: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="number" placeholder="調理時間（分）" value={newRecipe.cookTime} onChange={(e) => setNewRecipe({...newRecipe, cookTime: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="number" placeholder="人数" value={newRecipe.servings} onChange={(e) => setNewRecipe({...newRecipe, servings: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                  </div>
                  
                  <h4 style={{ marginBottom: '1rem' }}>調理手順</h4>
                  {recipeSteps.map((step, index) => (
                    <div key={index} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <span style={{ padding: '0.75rem', fontWeight: 'bold', color: '#6b7280' }}>{index + 1}</span>
                      <input
                        type="text"
                        placeholder="手順の説明"
                        value={step.description}
                        onChange={(e) => updateRecipeStep(index, 'description', e.target.value)}
                        style={{ flex: 1, padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                      />
                      <input
                        type="number"
                        placeholder="時間(分)"
                        value={step.duration}
                        onChange={(e) => updateRecipeStep(index, 'duration', Number(e.target.value))}
                        style={{ width: '100px', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                      />
                      <button onClick={() => removeRecipeStep(index)} style={{ padding: '0.75rem 1rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer' }}>削除</button>
                    </div>
                  ))}
                  <button onClick={addRecipeStep} style={{ marginBottom: '1rem', padding: '0.5rem 1rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer' }}>+ 手順を追加</button>
                  
                  <textarea
                    placeholder="調理のコツ・ポイント"
                    value={newRecipe.tips}
                    onChange={(e) => setNewRecipe({...newRecipe, tips: e.target.value})}
                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem', minHeight: '100px', marginBottom: '1rem' }}
                  />
                  
                  <button onClick={addRecipe} style={{ padding: '0.75rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', width: '100%', fontWeight: '600' }}>
                    登録
                  </button>
                </div>
              )}

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {recipes.map((recipe) => {
                  const menu = menus.find(m => m.id === recipe.menuId);
                  return (
                    <div key={recipe.id} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                        <div>
                          <h3 style={{ margin: 0, marginBottom: '0.5rem' }}>{menu?.name}</h3>
                          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                            <span>⏱️ 準備: {recipe.prepTime}分</span>
                            <span>🔥 調理: {recipe.cookTime}分</span>
                            <span>👥 {recipe.servings}人分</span>
                            <span>📊 難易度: {recipe.difficulty === 'easy' ? '簡単' : recipe.difficulty === 'medium' ? '普通' : '難しい'}</span>
                          </div>
                        </div>
                        <button onClick={() => deleteRecipe(recipe.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer' }}>削除</button>
                      </div>
                      
                      <h4 style={{ marginBottom: '0.75rem', fontSize: '0.938rem' }}>調理手順</h4>
                      <ol style={{ marginLeft: '1.5rem', marginBottom: '1rem' }}>
                        {recipe.steps.map((step, index) => (
                          <li key={step.id} style={{ marginBottom: '0.5rem', color: '#374151' }}>
                            {step.description} <span style={{ color: '#9ca3af', fontSize: '0.813rem' }}>({step.duration}分)</span>
                          </li>
                        ))}
                      </ol>
                      
                      {recipe.tips && (
                        <div style={{ backgroundColor: '#fef3c7', padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid #f59e0b' }}>
                          <strong style={{ color: '#92400e' }}>💡 コツ:</strong>
                          <p style={{ margin: '0.5rem 0 0 0', color: '#78350f' }}>{recipe.tips}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Staff Tab */}
          {activeTab === 'staff' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>👥 スタッフ管理</h2>
                <button
                  onClick={() => setShowStaffForm(!showStaffForm)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#06b6d4',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {showStaffForm ? 'キャンセル' : '+ 新規スタッフ追加'}
                </button>
              </div>

              {showStaffForm && (
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '1rem' }}>新規スタッフ登録</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <input type="text" placeholder="名前" value={newStaff.name} onChange={(e) => setNewStaff({...newStaff, name: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <input type="email" placeholder="メールアドレス" value={newStaff.email} onChange={(e) => setNewStaff({...newStaff, email: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                    <select value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value as 'admin' | 'staff' | 'viewer'})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="viewer">閲覧者</option>
                      <option value="staff">スタッフ</option>
                      <option value="admin">管理者</option>
                    </select>
                  </div>
                  <button onClick={addStaff} style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#06b6d4', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', width: '100%', fontWeight: '600' }}>
                    登録
                  </button>
                </div>
              )}

              <div style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ backgroundColor: '#f8fafc' }}>
                    <tr>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>名前</th>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>メール</th>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>役割</th>
                      <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>登録日</th>
                      <th style={{ padding: '1rem', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontWeight: '600' }}>アクション</th>
                    </tr>
                  </thead>
                  <tbody>
                    {staff.map((member) => (
                      <tr key={member.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '1rem' }}>{member.name}</td>
                        <td style={{ padding: '1rem' }}>{member.email}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '1rem',
                            fontSize: '0.813rem',
                            fontWeight: '600',
                            backgroundColor: member.role === 'admin' ? '#fef3c7' : member.role === 'staff' ? '#dbeafe' : '#f3f4f6',
                            color: member.role === 'admin' ? '#92400e' : member.role === 'staff' ? '#1e40af' : '#374151'
                          }}>
                            {member.role === 'admin' ? '管理者' : member.role === 'staff' ? 'スタッフ' : '閲覧者'}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>{new Date(member.createdAt).toLocaleDateString('ja-JP')}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button onClick={() => deleteStaff(member.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                            削除
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>📦 発注管理</h2>
              
              <div style={{ backgroundColor: '#fef3c7', padding: '1rem', borderRadius: '0.75rem', marginBottom: '1.5rem', borderLeft: '4px solid #f59e0b' }}>
                <h3 style={{ margin: 0, marginBottom: '0.5rem', color: '#92400e' }}>🤖 AI発注提案</h3>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#78350f' }}>消費動向から自動的に発注が必要な食材を提案します</p>
              </div>

              {getOrderSuggestions().length > 0 && (
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: '600' }}>発注推奨リスト</h3>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {getOrderSuggestions().map((suggestion) => (
                      <div
                        key={suggestion.ingredient.id}
                        style={{
                          backgroundColor: 'white',
                          padding: '1.5rem',
                          borderRadius: '1rem',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                          borderLeft: `4px solid ${suggestion.urgency === 'high' ? '#dc2626' : suggestion.urgency === 'medium' ? '#f59e0b' : '#10b981'}`
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                              <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{suggestion.ingredient.name}</h4>
                              <span style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '1rem',
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                backgroundColor: suggestion.urgency === 'high' ? '#fee2e2' : suggestion.urgency === 'medium' ? '#fef3c7' : '#d1fae5',
                                color: suggestion.urgency === 'high' ? '#991b1b' : suggestion.urgency === 'medium' ? '#92400e' : '#065f46'
                              }}>
                                {suggestion.urgency === 'high' ? '🔴 緊急' : suggestion.urgency === 'medium' ? '🟡 推奨' : '🟢 余裕'}
                              </span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                              <div>
                                <span style={{ fontWeight: '600', color: '#374151' }}>現在在庫:</span> {suggestion.ingredient.currentStock}{suggestion.ingredient.unit}
                              </div>
                              <div>
                                <span style={{ fontWeight: '600', color: '#374151' }}>在庫切れまで:</span> {Math.ceil(suggestion.daysUntilStockout)}日
                              </div>
                              <div>
                                <span style={{ fontWeight: '600', color: '#374151' }}>日次消費:</span> {suggestion.consumptionRate.dailyAverage.toFixed(2)}{suggestion.ingredient.unit}
                              </div>
                              <div>
                                <span style={{ fontWeight: '600', color: '#374151' }}>推奨数量:</span> {suggestion.suggestedQuantity}{suggestion.ingredient.unit}
                              </div>
                              <div>
                                <span style={{ fontWeight: '600', color: '#374151' }}>推奨仕入先:</span> {suggestion.bestSupplier?.name || 'なし'}
                              </div>
                              <div>
                                <span style={{ fontWeight: '600', color: '#374151' }}>消費傾向:</span> 
                                {suggestion.consumptionRate.trend === 'increasing' ? ' 📈 増加' : 
                                 suggestion.consumptionRate.trend === 'decreasing' ? ' 📉 減少' : ' ➡️ 安定'}
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              if (suggestion.bestSupplier) {
                                setNewOrder({
                                  ingredientId: suggestion.ingredient.id,
                                  supplierId: suggestion.bestSupplier.id,
                                  quantity: suggestion.suggestedQuantity
                                });
                                setShowOrderForm(true);
                              }
                            }}
                            style={{
                              padding: '0.75rem 1.5rem',
                              backgroundColor: '#10b981',
                              color: 'white',
                              border: 'none',
                              borderRadius: '0.5rem',
                              cursor: 'pointer',
                              fontWeight: '600',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            📝 発注する
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {showOrderForm && (
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '1rem' }}>発注書作成</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <select value={newOrder.ingredientId} onChange={(e) => setNewOrder({...newOrder, ingredientId: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="">食材を選択</option>
                      {ingredients.map(ing => (
                        <option key={ing.id} value={ing.id}>{ing.name}</option>
                      ))}
                    </select>
                    <select value={newOrder.supplierId} onChange={(e) => setNewOrder({...newOrder, supplierId: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                      <option value="">仕入先を選択</option>
                      {suppliers.map(sup => (
                        <option key={sup.id} value={sup.id}>{sup.name}</option>
                      ))}
                    </select>
                    <input type="number" placeholder="数量" value={newOrder.quantity} onChange={(e) => setNewOrder({...newOrder, quantity: Number(e.target.value)})} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                    <button onClick={createOrder} style={{ flex: 1, padding: '0.75rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                      発注を確定
                    </button>
                    <button onClick={() => setShowOrderForm(false)} style={{ flex: 1, padding: '0.75rem', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                      キャンセル
                    </button>
                  </div>
                </div>
              )}

              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: '600' }}>発注履歴</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {purchaseOrders.map((order) => {
                  const ingredient = ingredients.find(i => i.id === order.ingredientId);
                  const supplier = suppliers.find(s => s.id === order.supplierId);
                  return (
                    <div key={order.id} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <h4 style={{ margin: 0, marginBottom: '0.5rem' }}>{ingredient?.name} - {order.quantity}{ingredient?.unit}</h4>
                          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>仕入先: {supplier?.name}</p>
                          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>発注日: {new Date(order.orderDate).toLocaleDateString('ja-JP')}</p>
                          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>配達予定: {new Date(order.expectedDeliveryDate).toLocaleDateString('ja-JP')}</p>
                          <p style={{ margin: '0.5rem 0 0 0', fontSize: '1rem', fontWeight: '600' }}>合計: ¥{order.totalCost.toLocaleString()}</p>
                        </div>
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as PurchaseOrder['status'])}
                          style={{
                            padding: '0.5rem 1rem',
                            border: '2px solid #e5e7eb',
                            borderRadius: '0.5rem',
                            fontWeight: '600',
                            backgroundColor: order.status === 'delivered' ? '#d1fae5' : order.status === 'ordered' ? '#dbeafe' : order.status === 'cancelled' ? '#fee2e2' : '#fef3c7',
                            color: order.status === 'delivered' ? '#065f46' : order.status === 'ordered' ? '#1e40af' : order.status === 'cancelled' ? '#991b1b' : '#92400e'
                          }}
                        >
                          <option value="pending">保留中</option>
                          <option value="ordered">発注済み</option>
                          <option value="delivered">配達完了</option>
                          <option value="cancelled">キャンセル</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Simulator Tab */}
          {activeTab === 'simulator' && (
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>💰 価格シミュレーター</h2>
              
              <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ marginBottom: '1rem' }}>価格変更シミュレーション</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <select value={simulatorMenu} onChange={(e) => setSimulatorMenu(e.target.value)} style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                    <option value="">メニューを選択</option>
                    {menus.map(menu => (
                      <option key={menu.id} value={menu.id}>{menu.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="新しい価格（円）"
                    value={simulatorPrice}
                    onChange={(e) => setSimulatorPrice(Number(e.target.value))}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                </div>

                {simulation && (
                  <div style={{ backgroundColor: '#f9fafb', padding: '1.5rem', borderRadius: '0.75rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>シミュレーション結果</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                      <div>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>現在の価格</p>
                        <p style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', fontWeight: 'bold' }}>¥{simulation.currentPrice.toLocaleString()}</p>
                      </div>
                      <div>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>新しい価格</p>
                        <p style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>¥{simulation.newPrice.toLocaleString()}</p>
                      </div>
                      <div>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>現在の原価率</p>
                        <p style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', fontWeight: 'bold' }}>{simulation.currentCostRate.toFixed(1)}%</p>
                      </div>
                      <div>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>新しい原価率</p>
                        <p style={{
                          margin: '0.25rem 0 0 0',
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          color: simulation.newCostRate < simulation.currentCostRate ? '#10b981' : '#dc2626'
                        }}>
                          {simulation.newCostRate.toFixed(1)}%
                        </p>
                      </div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>利益変化（1個あたり）</p>
                        <p style={{
                          margin: '0.25rem 0 0 0',
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          color: simulation.profitChange > 0 ? '#10b981' : '#dc2626'
                        }}>
                          {simulation.profitChange > 0 ? '+' : ''}¥{simulation.profitChange.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Export Tab */}
          {activeTab === 'export' && (
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>📥 データエクスポート</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '0.75rem' }}>📈 売上データ</h3>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>全ての売上記録をCSV形式でエクスポート</p>
                  <button onClick={() => exportData('sales')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                    エクスポート
                  </button>
                </div>
                
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '0.75rem' }}>📦 在庫データ</h3>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>食材の在庫情報をCSV形式でエクスポート</p>
                  <button onClick={() => exportData('inventory')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                    エクスポート
                  </button>
                </div>
                
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '0.75rem' }}>🍽️ メニューデータ</h3>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>メニューと原価情報をCSV形式でエクスポート</p>
                  <button onClick={() => exportData('menus')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#f59e0b', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                    エクスポート
                  </button>
                </div>
                
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <h3 style={{ marginBottom: '0.75rem' }}>🏢 仕入先データ</h3>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>仕入先情報をCSV形式でエクスポート</p>
                  <button onClick={() => exportData('suppliers')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                    エクスポート
                  </button>
                </div>
                
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', gridColumn: 'span 2' }}>
                  <h3 style={{ marginBottom: '0.75rem' }}>💾 全データ一括</h3>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>全てのデータをまとめてCSV形式でエクスポート</p>
                  <button onClick={() => exportData('all')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '600' }}>
                    全データをエクスポート
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Alerts Tab */}
          {activeTab === 'alerts' && (
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>🔔 アラート・通知</h2>
              
              <div style={{ display: 'grid', gap: '1rem' }}>
                {alerts.length === 0 ? (
                  <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                    <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>✅ 現在、アラートはありません</p>
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <div
                      key={alert.id}
                      style={{
                        backgroundColor: 'white',
                        padding: '1.5rem',
                        borderRadius: '1rem',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        borderLeft: `4px solid ${alert.type === 'warning' ? '#f59e0b' : alert.type === 'info' ? '#3b82f6' : '#10b981'}`
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>
                          {alert.type === 'warning' ? '⚠️' : alert.type === 'info' ? 'ℹ️' : '✅'}
                        </span>
                        <p style={{ margin: 0, flex: 1 }}>{alert.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>⚙️ 設定</h2>
              
              <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ marginBottom: '1rem' }}>🏢 レストラン情報</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input
                    type="text"
                    placeholder="レストラン名"
                    value={restaurantSettings.name}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, name: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                  <input
                    type="email"
                    placeholder="メールアドレス"
                    value={restaurantSettings.email}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, email: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                  <input
                    type="tel"
                    placeholder="電話番号"
                    value={restaurantSettings.phone}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, phone: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                  <input
                    type="text"
                    placeholder="担当者名"
                    value={restaurantSettings.contactPerson}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, contactPerson: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                  <input
                    type="text"
                    placeholder="住所"
                    value={restaurantSettings.address}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, address: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem', gridColumn: 'span 2' }}
                  />
                </div>
              </div>

              <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ marginBottom: '1rem' }}>📧 EmailJS設定</h3>
                <div style={{ backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', borderLeft: '4px solid #3b82f6' }}>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#1e40af' }}>
                    <strong>📝 設定方法:</strong> EmailJSアカウントを作成し、以下の情報を入力してください。<br/>
                    詳細は <code>EMAILJS_SETUP.md</code> を参照してください。
                  </p>
                </div>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <input
                    type="text"
                    placeholder="Service ID"
                    value={restaurantSettings.emailjsServiceId}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, emailjsServiceId: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                  <input
                    type="text"
                    placeholder="Template ID"
                    value={restaurantSettings.emailjsTemplateId}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, emailjsTemplateId: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                  <input
                    type="text"
                    placeholder="Public Key"
                    value={restaurantSettings.emailjsPublicKey}
                    onChange={(e) => setRestaurantSettings({...restaurantSettings, emailjsPublicKey: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  />
                </div>
                {(!restaurantSettings.emailjsServiceId || !restaurantSettings.emailjsTemplateId || !restaurantSettings.emailjsPublicKey) && (
                  <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '0.5rem', borderLeft: '4px solid #f59e0b' }}>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#92400e' }}>
                      ⚠️ EmailJS設定が未完了です。発注メール送信機能を使用するには設定が必要です。
                    </p>
                  </div>
                )}
              </div>

              <button onClick={saveSettings} style={{ width: '100%', padding: '1rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '0.75rem', cursor: 'pointer', fontWeight: '600', fontSize: '1rem' }}>
                💾 設定を保存
              </button>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default App;
