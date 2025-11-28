// この関数群をApp.tsxに統合する必要があります

// レシピ管理関数
const addRecipe = () => {
  if (!newRecipe.menuId) return;
  
  const recipe: Recipe = {
    id: Date.now().toString(),
    menuId: newRecipe.menuId,
    steps: recipeSteps,
    prepTime: newRecipe.prepTime,
    cookTime: newRecipe.cookTime,
    difficulty: newRecipe.difficulty,
    servings: newRecipe.servings,
    tips: newRecipe.tips,
    variations: []
  };
  
  setRecipes([...recipes, recipe]);
  resetRecipeForm();
  alert('レシピが登録されました！');
};

// スタッフ管理関数
const addStaff = () => {
  if (!newStaff.name || !newStaff.email) {
    alert('名前とメールアドレスは必須です');
    return;
  }
  
  const staff: Staff = {
    id: Date.now().toString(),
    name: newStaff.name,
    email: newStaff.email,
    role: newStaff.role,
    assignedMenus: [],
    createdAt: new Date()
  };
  
  setStaffList([...staffList, staff]);
  setNewStaff({ name: '', email: '', role: 'staff' });
  alert('スタッフが追加されました！');
};

// 発注管理関数
const createOrder = (ingredientId: string, supplierId: string, quantity: number) => {
  const ingredient = ingredients.find(i => i.id === ingredientId);
  const supplier = suppliers.find(s => s.id === supplierId);
  
  if (!ingredient || !supplier) return;
  
  const supplierPrice = supplierPrices.find(
    sp => sp.ingredientId === ingredientId && sp.supplierId === supplierId
  );
  
  if (!supplierPrice) return;
  
  const order: PurchaseOrder = {
    id: Date.now().toString(),
    ingredientId,
    supplierId,
    quantity,
    orderDate: new Date(),
    expectedDeliveryDate: new Date(Date.now() + supplierPrice.leadTime * 24 * 60 * 60 * 1000),
    status: 'ordered',
    totalCost: quantity * supplierPrice.price
  };
  
  setPurchaseOrders([...purchaseOrders, order]);
  
  // EmailJS経由でメール送信
  sendOrderNotification(order, ingredient, supplier, supplierPrice);
  
  alert(`発注を完了しました！\n合計金額: ¥${order.totalCost.toLocaleString()}`);
};

// メール送信関数 (EmailJS統合)
const sendOrderNotification = async (
  order: PurchaseOrder,
  ingredient: Ingredient,
  supplier: Supplier,
  supplierPrice: SupplierPrice
) => {
  // EmailJS設定確認
  if (!restaurantSettings.emailjsServiceId || 
      !restaurantSettings.emailjsTemplateId || 
      !restaurantSettings.emailjsPublicKey) {
    console.warn('EmailJS not configured. Skipping email notification.');
    return;
  }
  
  try {
    const templateParams = {
      to_email: supplier.email,
      to_name: supplier.name,
      from_email: restaurantSettings.email,
      from_name: restaurantSettings.name,
      order_id: order.id,
      order_date: order.orderDate.toLocaleDateString('ja-JP'),
      delivery_date: order.expectedDeliveryDate.toLocaleDateString('ja-JP'),
      ingredient_name: ingredient.name,
      quantity: order.quantity,
      unit: ingredient.unit,
      unit_price: supplierPrice.price,
      total_cost: order.totalCost,
      restaurant_phone: restaurantSettings.phone,
      restaurant_address: restaurantSettings.address,
      contact_person: restaurantSettings.contactPerson
    };
    
    await emailjs.send(
      restaurantSettings.emailjsServiceId,
      restaurantSettings.emailjsTemplateId,
      templateParams,
      restaurantSettings.emailjsPublicKey
    );
    
    alert('発注メールが送信されました！');
  } catch (error) {
    console.error('Email send error:', error);
    alert('メール送信に失敗しました。設定を確認してください。');
  }
};

// データエクスポート関数
const exportData = (type: ExportType) => {
  let data: any = {};
  let filename = '';
  
  switch (type) {
    case 'sales':
      data = salesRecords;
      filename = 'sales-data.json';
      break;
    case 'inventory':
      data = ingredients;
      filename = 'inventory-data.json';
      break;
    case 'menus':
      data = menus;
      filename = 'menus-data.json';
      break;
    case 'suppliers':
      data = suppliers;
      filename = 'suppliers-data.json';
      break;
    case 'all':
      data = {
        sales: salesRecords,
        inventory: ingredients,
        menus: menus,
        suppliers: suppliers,
        recipes: recipes,
        staff: staffList,
        orders: purchaseOrders
      };
      filename = 'complete-data.json';
      break;
  }
  
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  
  alert(`${filename} をダウンロードしました！`);
};

