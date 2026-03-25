import { useCallback, useMemo } from "react";
import { Avatar, Button, Layout, Menu, Popover, message } from "antd";
import Cookies from "js-cookie";
import { FiCopy, FiLogOut, FiMail, FiUser, FiMenu } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import logo from '../../assets/Logo_Branco.svg';

const { Header } = Layout;

const CustomHeader = ({ dataUser, onToggle, isMobile }) => {
  const { t } = useTranslation();

  const userData = useMemo(() => dataUser?.userData?.data || {}, [dataUser]);

  const handleLogout = useCallback(() => {
    Cookies.remove("token");
    Cookies.remove("user");
    Cookies.remove("language");
    window.location.href = "/";
  }, []);

  const handleShareContact = useCallback(() => {
    const referralCode = userData?.referral_code;
    if (!referralCode) {
      message.warning(t("partilhar_form.erro_partilhar_form"));
      return;
    }
    navigator.clipboard
      .writeText(referralCode)
      .then(() => message.success(t("partilhar_form.sucesso_copiar")))
      .catch(() => message.error(t("partilhar_form.erro_copiar")));
  }, [userData?.referral_code, t]);

  const userId = dataUser?.userData?.ID;

  const menuContent = useMemo(() => (
    <div className="w-84 perfil-menu">
      <div className="px-5 py-2">
        <span className="flex items-center gap-2 mt-1">
          <FiUser size={16} color="#000" />
          ID: {userId}
        </span>
        <span className="flex items-center gap-2">
          <FiMail size={16} color="#000" />
          {userData?.user_email}
        </span>
      </div>
      <hr style={{ borderColor: "#555", opacity: 0.3 }} />
      <Menu items={[
        { key: 'share', onClick: handleShareContact, label: <span className="flex items-center gap-2"><FiCopy size={16} color="#000" />{t("partilhar_form.partilhar")}</span> },
        { type: 'divider', style: { borderColor: '#555', opacity: 0.3 } },
        { key: 'logout', onClick: handleLogout, label: <span className="flex items-center gap-2 text-[#E22D57]"><FiLogOut size={16} color="#E22D57" />{t("logout")}</span> },
      ]} />
    </div>
  ), [handleShareContact, handleLogout, t, userData, userId]);

  return (
    <Header className="flex items-center px-4 py-2 gap-4 justify-between header-main" style={{ height: 56, lineHeight: '56px' }}>
      <div className="flex items-center gap-3">
        <Button
          type="text"
          onClick={onToggle}
          className="!text-white hover:bg-white/10"
          style={{ minWidth: 44, minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          icon={<FiMenu size={22} />}
        />
        <img src={logo} alt="Logo" className="h-7 object-contain" />
      </div>

      <Popover placement="bottomRight" content={menuContent} trigger="click">
        <div className="flex gap-2 items-center cursor-pointer text-white">
          <Avatar className="m-1 bg-white" size={32} src={userData?.foto_perfil} />
          {!isMobile && (
            <div className="flex flex-col">
              <span className="text-xs font-semibold">{userData?.display_name}</span>
              <span className="text-xs">{userData?.cargo}</span>
            </div>
          )}
        </div>
      </Popover>
    </Header>
  );
};

export default CustomHeader;
