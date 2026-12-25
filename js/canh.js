// Mục lục bảy cảnh theo thứ tự ga. DUNG dựng hình (luồng riêng), DONG cho cảnh chuyển động (luồng chính).
import * as HA from './canh-hoian.js';import * as DN from './canh-danang.js';import * as HU from './canh-hue.js';
export const THU_TU=[['hoiAn','hoian'],['cauRong','caurong'],['cauVang','bana'],['haiVan','haivan'],['ngoMon','ngomon'],['truongTien','truongtien'],['thienMu','thienmu']];
export const DUNG={hoiAn:HA.hoiAn,cauRong:DN.cauRong,cauVang:DN.cauVang,haiVan:DN.haiVan,ngoMon:HU.ngoMon,truongTien:HU.truongTien,thienMu:HU.thienMu};
export const DONG={...HA.DONG,...DN.DONG,...HU.DONG};
