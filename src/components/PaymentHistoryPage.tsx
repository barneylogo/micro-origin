import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Download,
  Calendar,
  Filter,
  Package,
  ShoppingCart,
  CreditCard
} from "lucide-react";
import { Link } from "react-router-dom";

// モックデータ
const allTransactions = [
  {
    id: "TXN-2024-001",
    date: "2024年12月31日",
    type: "income",
    category: "sales_commission",
    description: "販売報酬の振込（12月分）",
    artworkTitle: "青の記憶",
    amount: 9500,
    status: "completed"
  },
  {
    id: "TXN-2024-002",
    date: "2024年12月15日",
    type: "expense",
    category: "shipping",
    description: "作品返送料",
    artworkTitle: "都市の夜",
    amount: -1500,
    status: "completed"
  },
  {
    id: "TXN-2024-003",
    date: "2024年11月30日",
    type: "income",
    category: "sales_commission",
    description: "販売報酬の振込（11月分）",
    artworkTitle: "Forest Light",
    amount: 12000,
    status: "completed"
  },
  {
    id: "TXN-2024-004",
    date: "2024年11月18日",
    type: "expense",
    category: "shipping",
    description: "作品返送料",
    artworkTitle: "秋の風景",
    amount: -1800,
    status: "completed"
  },
  {
    id: "TXN-2024-005",
    date: "2024年10月31日",
    type: "income",
    category: "sales_commission",
    description: "販売報酬の振込（10月分）",
    artworkTitle: "都市の夕暮れ",
    amount: 8500,
    status: "completed"
  },
  {
    id: "TXN-2024-006",
    date: "2024年10月20日",
    type: "income",
    category: "sales_commission",
    description: "販売報酬の振込（10月分）",
    artworkTitle: "静かな森",
    amount: 7000,
    status: "completed"
  },
  {
    id: "TXN-2024-007",
    date: "2024年9月30日",
    type: "income",
    category: "sales_commission",
    description: "販売報酬の振込（9月分）",
    artworkTitle: "夕暮れの街",
    amount: 3800,
    status: "completed"
  },
  {
    id: "TXN-2024-008",
    date: "2024年9月10日",
    type: "expense",
    category: "shipping",
    description: "作品返送料",
    artworkTitle: "朝の光",
    amount: -2000,
    status: "completed"
  },
  {
    id: "TXN-2025-001",
    date: "2025年1月31日",
    type: "income",
    category: "sales_commission",
    description: "販売報酬の振込（1月分・予定）",
    artworkTitle: "-",
    amount: 9500,
    status: "pending"
  }
];

export function PaymentHistoryPage() {
  const [filterType, setFilterType] = useState("all");
  const [filterPeriod, setFilterPeriod] = useState("all");

  // フィルタリング
  const filteredTransactions = allTransactions.filter(transaction => {
    if (filterType !== "all" && transaction.type !== filterType) return false;
    
    if (filterPeriod !== "all") {
      const transactionDate = new Date(transaction.date);
      const now = new Date();
      
      if (filterPeriod === "this_month") {
        if (transactionDate.getMonth() !== now.getMonth() || 
            transactionDate.getFullYear() !== now.getFullYear()) return false;
      } else if (filterPeriod === "last_3_months") {
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
        if (transactionDate < threeMonthsAgo) return false;
      } else if (filterPeriod === "last_6_months") {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        if (transactionDate < sixMonthsAgo) return false;
      }
    }
    
    return true;
  });

  // 統計計算
  const totalIncome = filteredTransactions
    .filter(t => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpense = Math.abs(filteredTransactions
    .filter(t => t.type === "expense" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0));
  
  const netAmount = totalIncome - totalExpense;

  const getTypeIcon = (type: string) => {
    if (type === "income") {
      return <TrendingUp className="w-5 h-5 text-green-600" />;
    }
    return <TrendingDown className="w-5 h-5 text-gray-600" />;
  };

  const getCategoryIcon = (category: string) => {
    if (category === "sales_commission") {
      return <ShoppingCart className="w-4 h-4" />;
    }
    if (category === "shipping") {
      return <Package className="w-4 h-4" />;
    }
    return <CreditCard className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-6 py-24">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link to="/corporate-dashboard">
            <Button variant="ghost" className="mb-4 -ml-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              ダッシュボードに戻る
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl text-primary mb-2">入出金履歴</h1>
              <p className="text-gray-600">すべての取引履歴を確認できます</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              CSVダウンロード
            </Button>
          </div>
        </div>

        {/* サマリーカード */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription>総入金額</CardDescription>
              <CardTitle className="text-3xl text-green-600">
                ¥{totalIncome.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                販売報酬の合計
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-200">
            <CardHeader className="pb-3">
              <CardDescription>総出金額</CardDescription>
              <CardTitle className="text-3xl text-gray-600">
                ¥{totalExpense.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                返送料などの費用
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-white">
            <CardHeader className="pb-3">
              <CardDescription>純利益</CardDescription>
              <CardTitle className="text-3xl text-primary">
                ¥{netAmount.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                入金 - 出金
              </p>
            </CardContent>
          </Card>
        </div>

        {/* フィルターとタブ */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>取引履歴</CardTitle>
                <CardDescription>
                  {filteredTransactions.length}件の取引
                </CardDescription>
              </div>
              <div className="flex gap-3">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-32">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">すべて</SelectItem>
                    <SelectItem value="income">入金のみ</SelectItem>
                    <SelectItem value="expense">出金のみ</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterPeriod} onValueChange={setFilterPeriod}>
                  <SelectTrigger className="w-40">
                    <Calendar className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全期間</SelectItem>
                    <SelectItem value="this_month">今月</SelectItem>
                    <SelectItem value="last_3_months">過去3ヶ月</SelectItem>
                    <SelectItem value="last_6_months">過去6ヶ月</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                    transaction.type === "income"
                      ? "bg-green-50 border-green-200"
                      : "bg-gray-50 border-gray-200"
                  } ${transaction.status === "pending" ? "opacity-60" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "income" ? "bg-green-100" : "bg-gray-100"
                      }`}>
                        {getTypeIcon(transaction.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm">{transaction.description}</p>
                          {transaction.status === "pending" && (
                            <Badge variant="outline" className="text-xs">
                              予定
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            {getCategoryIcon(transaction.category)}
                            {transaction.id}
                          </span>
                          <span>{transaction.date}</span>
                          {transaction.artworkTitle !== "-" && (
                            <span>「{transaction.artworkTitle}」</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg ${
                        transaction.type === "income" ? "text-green-600" : "text-gray-600"
                      }`}>
                        {transaction.type === "income" ? "+" : ""}
                        ¥{Math.abs(transaction.amount).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {filteredTransactions.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">該当する取引がありません</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
