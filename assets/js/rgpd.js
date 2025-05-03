//Añade el checkbox
jQuery(document).ready(function ($) {
    //Valida al inicio si el formulario de facturación está cargado
    let checkInterval_rgpd = setInterval(function () {
        const checkbox = $(".wp-block-woocommerce-checkout-terms-block");
        if (checkbox.length) {
            //Inserta el checkbox de política de privacidad
            $('.wp-block-woocommerce-checkout-terms-block .wc-block-components-checkbox').after(apg_rgpd.html);

            //Detecta cambios en el checkbox
            $(document).on('change', '#privacy_policy_checkbox', function () {
                var isChecked = $(this).is(':checked');

                //Quita el error si se marca
                if (isChecked) {
                    $(this).attr('aria-invalid', 'false').closest('.wc-block-components-checkbox').removeClass('has-error');
                } else {
                    $(this).attr('aria-invalid', 'true').closest('.wc-block-components-checkbox').addClass('has-error');
                }                
            });

            $('p.checkout').off('click').on('click', function () {
                $('ul.checkout').toggle();
                $('p.checkout').html($('ul.checkout').is(':visible') ? apg_rgpd.cabecera + ' <span>(-)</span>' : apg_rgpd.cabecera + ' <span>(+)</span>');
            });
            
            //Añade un margen superior a los textos
            $('.RGPD').css('margin-top', 16);

            //Valida antes de enviar el pedido
            $('.wc-block-components-checkout-place-order-button').on('click', function (e) {
                e.preventDefault(); // Bloquea el pedido
                var privacyCheckbox = $('#privacy_policy_checkbox');
                if (!privacyCheckbox.is(':checked')) {
                    //Marca como inválido en WooCommerce Blocks
                    privacyCheckbox.attr('aria-invalid', 'true').closest('.wc-block-components-checkbox').addClass('has-error');
                    privacyCheckbox.focus();
                }
            });

            clearInterval(checkInterval_rgpd);
        }
    }, 500);
});
