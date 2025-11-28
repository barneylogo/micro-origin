import { useState } from "react";
import { motion } from "motion/react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import { Shield, FileText, CheckCircle } from "lucide-react";

interface TermsAgreementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAgree: () => void;
}

export function TermsAgreementDialog({
  open,
  onOpenChange,
  onAgree
}: TermsAgreementDialogProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToDamage, setAgreedToDamage] = useState(false);

  const handleAgree = () => {
    if (agreedToTerms && agreedToDamage) {
      // LocalStorageに同意済みフラグを保存
      localStorage.setItem("mgj_terms_agreed", "true");
      onAgree();
      onOpenChange(false);
    }
  };

  const canProceed = agreedToTerms && agreedToDamage;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-3xl max-h-[90vh]">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-3 text-2xl">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C3A36D] to-[#D4B478] flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            利用規約への同意
          </AlertDialogTitle>
          <AlertDialogDescription className="text-base">
            作品の展示を開始する前に、以下の利用規約をご確認ください
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-6 py-4">
          {/* 利用規約 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#C3A36D]" />
              <h3 className="text-lg text-[#3A3A3A]">利用規約</h3>
            </div>
            <ScrollArea className="h-48 rounded-lg border border-gray-200 p-4 bg-[#F8F6F1]/50">
              <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                <p className="font-medium">第1条（サービスの内容）</p>
                <p>
                  Micro Gallery Japan（以下「本サービス」）は、アート作品の展示・販売を支援するプラットフォームです。
                  法人様は、展示スペースを提供し、作品が売れた場合に収益を得ることができます。
                </p>

                <p className="font-medium">第2条（展示料金）</p>
                <p>
                  作品の展示は完全無料です。作品が売れた場合のみ、販売価格の一定割合を収益としてお受け取りいただけます。
                </p>

                <p className="font-medium">第3条（作品の管理責任）</p>
                <p>
                  展示中の作品は、法人様に管理責任があります。作品の破損・紛失・盗難等が発生した場合は、
                  速やかに当社にご連絡ください。
                </p>

                <p className="font-medium">第4条（返却プロセス）</p>
                <p>
                  リース期間6ヶ月以上の作品の返却送料はアーティスト負担、6ヶ月未満の場合は法人負担となります。
                  法人負担の送料は当社が立替え、月次でご請求させていただきます。
                </p>

                <p className="font-medium">第5条（禁止事項）</p>
                <p>
                  作品の無断複製、改変、転売、第三者への譲渡は禁止されています。
                  これらの行為が発覚した場合、損害賠償を請求する場合があります。
                </p>

                <p className="font-medium">第6条（契約の解除）</p>
                <p>
                  本規約に違反した場合、当社は事前の通知なく本サービスの利用を停止または契約を解除することができます。
                </p>

                <p className="font-medium">第7条（免責事項）</p>
                <p>
                  天災、事故、その他不可抗力による作品の損傷については、当社は責任を負いかねます。
                </p>

                <p className="font-medium">第8条（個人情報の取り扱い）</p>
                <p>
                  当社は、お客様の個人情報をプライバシーポリシーに基づき適切に管理します。
                  第三者への提供は、お客様の同意なく行いません。
                </p>
              </div>
            </ScrollArea>
          </div>

          {/* 損害賠償規約 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#C3A36D]" />
              <h3 className="text-lg text-[#3A3A3A]">損害賠償に関する規約</h3>
            </div>
            <ScrollArea className="h-40 rounded-lg border border-gray-200 p-4 bg-[#F8F6F1]/50">
              <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                <p className="font-medium">第1条（損害賠償の範囲）</p>
                <p>
                  展示中の作品に破損、汚損、紛失、盗難等が発生し、法人様の過失が認められる場合、
                  作品の販売価格相当額を上限として損害賠償責任を負っていただきます。
                </p>

                <p className="font-medium">第2条（免責事由）</p>
                <p>
                  天災地変、火災、盗難（適切な防犯対策を講じていた場合）、その他不可抗力による損害については、
                  法人様の責任を免除いたします。
                </p>

                <p className="font-medium">第3条（損害発生時の対応）</p>
                <p>
                  作品に損害が発生した場合は、直ちに当社にご連絡ください。
                  当社が状況を確認し、責任の所在を判断させていただきます。
                </p>

                <p className="font-medium">第4条（保険加入の推奨）</p>
                <p>
                  高額な作品を展示する場合は、動産保険への加入を推奨しております。
                  保険に関するご相談は、当社までお問い合わせください。
                </p>
              </div>
            </ScrollArea>
          </div>

          {/* 同意チェックボックス */}
          <div className="space-y-4 pt-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 p-4 bg-white rounded-lg border-2 border-[#C3A36D]/20"
            >
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                className="mt-1"
              />
              <Label
                htmlFor="terms"
                className="text-sm text-gray-700 leading-relaxed cursor-pointer"
              >
                上記の
                <span className="text-[#C3A36D] font-medium">利用規約</span>
                を読み、内容に同意します
              </Label>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-3 p-4 bg-white rounded-lg border-2 border-[#C3A36D]/20"
            >
              <Checkbox
                id="damage"
                checked={agreedToDamage}
                onCheckedChange={(checked) => setAgreedToDamage(checked as boolean)}
                className="mt-1"
              />
              <Label
                htmlFor="damage"
                className="text-sm text-gray-700 leading-relaxed cursor-pointer"
              >
                上記の
                <span className="text-[#C3A36D] font-medium">損害賠償に関する規約</span>
                を読み、内容に同意します
              </Label>
            </motion.div>
          </div>
        </div>

        <AlertDialogFooter className="flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            キャンセル
          </Button>
          <Button
            onClick={handleAgree}
            disabled={!canProceed}
            className="w-full sm:w-auto bg-gradient-to-r from-[#C3A36D] to-[#D4B478] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {canProceed ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                同意して続ける
              </>
            ) : (
              "すべての項目に同意してください"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
